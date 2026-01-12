import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import {
  CreateCourseInstanceDto,
  UpdateCourseInstanceDto,
  CourseInstanceQueryDto,
  ScheduleConflict,
} from './dto/course-instance.dto';

@Injectable()
export class CourseInstancesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseInstanceDto: CreateCourseInstanceDto) {
    return this.prisma.course_instance.create({
      data: {
        id: createCourseInstanceDto.courseId + '-INST-' + Date.now(),
        course_id: createCourseInstanceDto.courseId,
        professor_id: createCourseInstanceDto.professorId,
        schedule: createCourseInstanceDto.schedule as any,
        classroom: createCourseInstanceDto.classroom || '',
        seats_total: createCourseInstanceDto.seatsTotal,
        seats_available: createCourseInstanceDto.seatsAvailable,
        semester: createCourseInstanceDto.semester,
        year: createCourseInstanceDto.year,
      },
      include: {
        course: {
          include: {
            program: true,
          },
        },
        professor: true,
      },
    });
  }

  async findAll(query?: CourseInstanceQueryDto) {
    const where: any = {};

    if (query?.courseId) {
      where.course_id = query.courseId;
    }

    if (query?.professorId) {
      where.professor_id = query.professorId;
    }

    if (query?.semester) {
      where.semester = query.semester;
    }

    if (query?.year) {
      where.year = query.year;
    }

    if (query?.programId) {
      where.course = { program_id: query.programId };
    }

    if (query?.available === 'true') {
      where.seats_available = { gt: 0 };
    }

    return this.prisma.course_instance.findMany({
      where,
      orderBy: [{ semester: 'asc' }, { year: 'asc' }, { course_id: 'asc' }],
      include: {
        course: {
          include: {
            program: true,
          },
        },
        professor: true,
      },
    });
  }

  async findOne(id: string) {
    const instance = await this.prisma.course_instance.findUnique({
      where: { id },
      include: {
        course: {
          include: {
            program: true,
            prerequisites: true,
          },
        },
        professor: true,
      },
    });

    if (!instance) {
      throw new NotFoundException(`Course instance with ID ${id} not found`);
    }

    return instance;
  }

  async update(id: string, updateCourseInstanceDto: UpdateCourseInstanceDto) {
    await this.findOne(id); // Check if exists

    const data: any = {};

    if (updateCourseInstanceDto.professorId) {
      data.professor_id = updateCourseInstanceDto.professorId;
    }

    if (updateCourseInstanceDto.schedule) {
      data.schedule = updateCourseInstanceDto.schedule;
    }

    if (updateCourseInstanceDto.classroom !== undefined) {
      data.classroom = updateCourseInstanceDto.classroom;
    }

    if (updateCourseInstanceDto.seatsTotal !== undefined) {
      data.seats_total = updateCourseInstanceDto.seatsTotal;
    }

    if (updateCourseInstanceDto.seatsAvailable !== undefined) {
      data.seats_available = updateCourseInstanceDto.seatsAvailable;
    }

    return this.prisma.course_instance.update({
      where: { id },
      data,
      include: {
        course: {
          include: {
            program: true,
          },
        },
        professor: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if exists

    return this.prisma.course_instance.delete({
      where: { id },
    });
  }

  async findByCourse(courseId: string) {
    return this.prisma.course_instance.findMany({
      where: { course_id: courseId },
      include: {
        professor: true,
      },
      orderBy: [{ semester: 'asc' }, { year: 'asc' }],
    });
  }

  async findByProgram(programId: string, semester?: number, year?: number) {
    const where: any = {
      course: { program_id: programId },
    };

    if (semester) {
      where.semester = semester;
    }

    if (year) {
      where.year = year;
    }

    return this.prisma.course_instance.findMany({
      where,
      include: {
        course: true,
        professor: true,
      },
      orderBy: [{ semester: 'asc' }, { year: 'asc' }, { course_id: 'asc' }],
    });
  }

  async findAvailable(programId: string, semester: number, year?: number) {
    const where: any = {
      course: { program_id: programId },
      semester,
      seats_available: { gt: 0 },
    };

    if (year) {
      where.year = year;
    }

    return this.prisma.course_instance.findMany({
      where,
      include: {
        course: true,
        professor: true,
      },
      orderBy: { course_id: 'asc' },
    });
  }

  async findByProfessor(professorId: string) {
    return this.prisma.course_instance.findMany({
      where: { professor_id: professorId },
      include: {
        course: {
          include: {
            program: true,
          },
        },
      },
      orderBy: [{ year: 'asc' }, { semester: 'asc' }],
    });
  }

  async checkScheduleConflicts(
    courseInstanceIds: string[],
  ): Promise<ScheduleConflict[]> {
    const instances = await this.prisma.course_instance.findMany({
      where: { id: { in: courseInstanceIds } },
      include: {
        course: true,
      },
    });

    const conflicts: ScheduleConflict[] = [];

    // Compare each pair of instances
    for (let i = 0; i < instances.length; i++) {
      for (let j = i + 1; j < instances.length; j++) {
        const instance1 = instances[i];
        const instance2 = instances[j];

        const instanceConflicts = this.detectConflictsBetweenInstances(
          instance1,
          instance2,
        );

        conflicts.push(...instanceConflicts);
      }
    }

    return conflicts;
  }

  private detectConflictsBetweenInstances(
    instance1: any,
    instance2: any,
  ): ScheduleConflict[] {
    const conflicts: ScheduleConflict[] = [];
    const schedule1 = instance1.schedule as any[];
    const schedule2 = instance2.schedule as any[];

    for (const slot1 of schedule1) {
      for (const slot2 of schedule2) {
        // Check if same day
        if (slot1.day === slot2.day) {
          // Check if times overlap
          const overlap = this.calculateTimeOverlap(
            slot1.startTime,
            slot1.endTime,
            slot2.startTime,
            slot2.endTime,
          );

          if (overlap > 0) {
            conflicts.push({
              courseInstance1Id: instance1.id,
              courseInstance2Id: instance2.id,
              course1Code: instance1.course.code,
              course2Code: instance2.course.code,
              day: slot1.day,
              time1: `${slot1.startTime}-${slot1.endTime}`,
              time2: `${slot2.startTime}-${slot2.endTime}`,
              overlapMinutes: overlap,
            });
          }
        }
      }
    }

    return conflicts;
  }

  private calculateTimeOverlap(
    start1: string,
    end1: string,
    start2: string,
    end2: string,
  ): number {
    const toMinutes = (time: string) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
    };

    const s1 = toMinutes(start1);
    const e1 = toMinutes(end1);
    const s2 = toMinutes(start2);
    const e2 = toMinutes(end2);

    // Calculate overlap
    const overlapStart = Math.max(s1, s2);
    const overlapEnd = Math.min(e1, e2);

    if (overlapStart < overlapEnd) {
      return overlapEnd - overlapStart;
    }

    return 0;
  }

  async decrementSeats(instanceId: string): Promise<void> {
    await this.prisma.course_instance.update({
      where: { id: instanceId },
      data: {
        seats_available: { decrement: 1 },
      },
    });
  }

  async incrementSeats(instanceId: string): Promise<void> {
    await this.prisma.course_instance.update({
      where: { id: instanceId },
      data: {
        seats_available: { increment: 1 },
      },
    });
  }

  async getStatistics(programId?: string) {
    const where = programId ? { course: { program_id: programId } } : {};

    const [total, availableTotal, byProgram, bySemester] = await Promise.all([
      this.prisma.course_instance.count({ where }),
      this.prisma.course_instance.aggregate({
        where: { ...where, seats_available: { gt: 0 } },
        _sum: { seats_available: true },
      }),
      this.prisma.course_instance.groupBy({
        by: ['course_id'],
        where,
        _count: { id: true },
      }),
      this.prisma.course_instance.groupBy({
        by: ['semester'],
        where,
        _count: { id: true },
        _avg: { seats_available: true },
      }),
    ]);

    return {
      totalInstances: total,
      totalAvailableSeats: availableTotal._sum.seats_available || 0,
      bySemester,
    };
  }
}
