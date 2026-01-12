import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateCourseDto, UpdateCourseDto } from './dto/course.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    const { prerequisites, programId, ...courseData } = createCourseDto;

    const prereqConnect = prerequisites
      ? prerequisites.map((id) => ({ id }))
      : [];

    return this.prisma.course.create({
      data: {
        id: `${programId}-${courseData.code}`,
        program_id: programId,
        code: courseData.code,
        name: courseData.name,
        credits: courseData.credits,
        description: courseData.description,
        level: courseData.level,
        prerequisites: {
          connect: prereqConnect,
        },
      },
      include: {
        program: true,
        prerequisites: true,
      },
    });
  }

  async findAll(programId?: string) {
    return this.prisma.course.findMany({
      where: programId ? { program_id: programId } : undefined,
      orderBy: [{ program_id: 'asc' }, { level: 'asc' }, { code: 'asc' }],
      include: {
        program: true,
        prerequisites: true,
        prerequisiteOf: true,
        preferences: true,
      },
    });
  }

  async findOne(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        program: true,
        prerequisites: true,
        prerequisiteOf: true,
        preferences: true,
        instances: {
          include: {
            professor: true,
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    await this.findOne(id); // Check if exists

    const { prerequisites, ...courseData } = updateCourseDto;

    const data: any = {};

    if (updateCourseDto.programId) data.program_id = updateCourseDto.programId;
    if (updateCourseDto.code) data.code = updateCourseDto.code;
    if (updateCourseDto.name) data.name = updateCourseDto.name;
    if (updateCourseDto.credits) data.credits = updateCourseDto.credits;
    if (updateCourseDto.description) data.description = updateCourseDto.description;
    if (updateCourseDto.level !== undefined) data.level = updateCourseDto.level;

    // Handle prerequisites update
    if (prerequisites !== undefined) {
      data.prerequisites = {
        set: [], // Clear existing
        connect: prerequisites.map((id) => ({ id })),
      };
    }

    return this.prisma.course.update({
      where: { id },
      data,
      include: {
        program: true,
        prerequisites: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if exists

    return this.prisma.course.delete({
      where: { id },
    });
  }

  async findByProgram(programId: string) {
    return this.prisma.course.findMany({
      where: { program_id: programId },
      orderBy: [{ level: 'asc' }, { code: 'asc' }],
      include: {
        prerequisites: true,
        prerequisiteOf: true,
      },
    });
  }

  async findByProgramAndCode(programId: string, code: string) {
    return this.prisma.course.findFirst({
      where: {
        program_id: programId,
        code,
      },
      include: {
        prerequisites: true,
      },
    });
  }

  async findByIds(ids: string[]) {
    return this.prisma.course.findMany({
      where: { id: { in: ids } },
      include: {
        program: true,
        prerequisites: true,
        instances: {
          include: {
            professor: true,
          },
        },
      },
    });
  }

  async getPrerequisites(courseId: string) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: { prerequisites: true },
    });

    return course?.prerequisites || [];
  }

  async getPrerequisiteChain(courseId: string): Promise<string[]> {
    const chain: string[] = [];
    const visited = new Set<string>();

    const traverse = async (id: string) => {
      if (visited.has(id)) return;
      visited.add(id);

      const prereqs = await this.getPrerequisites(id);
      for (const prereq of prereqs) {
        chain.push(prereq.id);
        await traverse(prereq.id);
      }
    };

    await traverse(courseId);
    return chain;
  }

  async validatePrerequisites(courseIds: string[]): Promise<{
    valid: boolean;
    missingPrerequisites: Array<{ course: string; missing: string[] }>;
    warnings: string[];
  }> {
    const courses = await this.prisma.course.findMany({
      where: { id: { in: courseIds } },
      include: { prerequisites: true },
    });

    const courseMap = new Map(courses.map((c) => [c.id, c]));
    const selectedIds = new Set(courseIds);
    const missingPrerequisites: Array<{ course: string; missing: string[] }> = [];
    const warnings: string[] = [];

    for (const course of courses) {
      const missing: string[] = [];

      for (const prereq of course.prerequisites) {
        if (!selectedIds.has(prereq.id)) {
          missing.push(prereq.code);
        }
      }

      if (missing.length > 0) {
        missingPrerequisites.push({
          course: course.code,
          missing,
        });
      }
    }

    // Check for potential circular dependencies
    for (const course of courses) {
      const chain = await this.getPrerequisiteChain(course.id);
      if (chain.includes(course.id)) {
        warnings.push(`Course ${course.code} has a circular prerequisite dependency`);
      }
    }

    return {
      valid: missingPrerequisites.length === 0,
      missingPrerequisites,
      warnings,
    };
  }

  async findByLevel(programId: string, level: number) {
    return this.prisma.course.findMany({
      where: {
        program_id: programId,
        level,
      },
      orderBy: { code: 'asc' },
      include: {
        prerequisites: true,
        instances: {
          include: {
            professor: true,
          },
        },
      },
    });
  }

  async getCourseStatistics(programId?: string) {
    const where = programId ? { program_id: programId } : {};

    const [total, byLevel, byProgram] = await Promise.all([
      this.prisma.course.count({ where }),
      this.prisma.course.groupBy({
        by: ['level'],
        where,
        _count: { id: true },
      }),
      this.prisma.course.groupBy({
        by: ['program_id'],
        where,
        _count: { id: true },
      }),
    ]);

    return {
      total,
      byLevel,
      byProgram,
    };
  }
}
