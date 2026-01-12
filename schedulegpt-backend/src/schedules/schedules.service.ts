import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateScheduleDto, UpdateScheduleDto, CreateScheduledSessionDto, UpdateScheduledSessionDto } from './dto/schedule.dto';

@Injectable()
export class SchedulesService {
  constructor(private prisma: PrismaService) {}

  // Schedule methods
  async createSchedule(createScheduleDto: CreateScheduleDto) {
    return this.prisma.schedule.create({
      data: {
        user_hash: createScheduleDto.userHash,
        semester: createScheduleDto.semester,
        year: createScheduleDto.year,
        status: createScheduleDto.status || 'draft',
      },
    });
  }

  async findAllSchedules(userHash?: string) {
    return this.prisma.schedule.findMany({
      where: userHash ? { user_hash: userHash } : undefined,
      orderBy: { created_at: 'desc' },
      include: {
        course_instances: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async findOneSchedule(id: string) {
    const schedule = await this.prisma.schedule.findUnique({
      where: { id },
      include: {
        course_instances: {
          include: {
            course: true,
            professor: true,
          },
          orderBy: [
            { schedule: 'asc' },
          ],
        },
      },
    });

    if (!schedule) {
      throw new NotFoundException(`Schedule with ID ${id} not found`);
    }

    return schedule;
  }

  async updateSchedule(id: string, updateScheduleDto: UpdateScheduleDto) {
    await this.findOneSchedule(id); // Check if exists

    return this.prisma.schedule.update({
      where: { id },
      data: updateScheduleDto,
    });
  }

  async removeSchedule(id: string) {
    await this.findOneSchedule(id); // Check if exists

    return this.prisma.schedule.delete({
      where: { id },
    });
  }

  async findSchedulesByUser(userHash: string) {
    return this.prisma.schedule.findMany({
      where: { user_hash: userHash },
      orderBy: [{ year: 'desc' }, { semester: 'desc' }],
      include: {
        course_instances: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  // CourseInstance methods (new)
  async addCourseInstanceToSchedule(scheduleId: string, courseInstanceId: string) {
    // Verify schedule exists
    await this.findOneSchedule(scheduleId);

    // Verify course instance exists
    const instance = await this.prisma.course_instance.findUnique({
      where: { id: courseInstanceId },
      include: { course: true },
    });

    if (!instance) {
      throw new NotFoundException(`Course instance ${courseInstanceId} not found`);
    }

    // Add course_instance relationship to schedule
    return this.prisma.schedule.update({
      where: { id: scheduleId },
      data: {
        course_instances: {
          connect: { id: courseInstanceId },
        },
      },
      include: {
        course_instances: {
          include: {
            course: true,
            professor: true,
          },
        },
      },
    });
  }

  async removeCourseInstanceFromSchedule(scheduleId: string, courseInstanceId: string) {
    return this.prisma.schedule.update({
      where: { id: scheduleId },
      data: {
        course_instances: {
          disconnect: { id: courseInstanceId },
        },
      },
      include: {
        course_instances: {
          include: {
            course: true,
            professor: true,
          },
        },
      },
    });
  }
}
