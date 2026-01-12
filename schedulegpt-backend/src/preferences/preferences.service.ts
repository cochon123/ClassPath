import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';

@Injectable()
export class PreferencesService {
  constructor(private prisma: PrismaService) {}

  async create(createPreferenceDto: CreatePreferenceDto) {
    return this.prisma.preference.create({
      data: {
        user_hash: createPreferenceDto.userHash,
        course_id: createPreferenceDto.courseId,
        priority: createPreferenceDto.priority || 1,
        preferred_times: createPreferenceDto.preferredTimes,
        avoid_days: createPreferenceDto.avoidDays,
        notes: createPreferenceDto.notes,
      },
    });
  }

  async findAll(userHash?: string, courseId?: string) {
    return this.prisma.preference.findMany({
      where: {
        user_hash: userHash,
        course_id: courseId,
      },
      orderBy: { priority: 'desc' },
      include: {
        course: true,
      },
    });
  }

  async findOne(id: string) {
    const preference = await this.prisma.preference.findUnique({
      where: { id },
      include: {
        course: true,
      },
    });

    if (!preference) {
      throw new NotFoundException(`Preference with ID ${id} not found`);
    }

    return preference;
  }

  async update(id: string, updatePreferenceDto: UpdatePreferenceDto) {
    await this.findOne(id); // Check if exists

    const data: any = {};
    if (updatePreferenceDto.priority) data.priority = updatePreferenceDto.priority;
    if (updatePreferenceDto.preferredTimes) data.preferred_times = updatePreferenceDto.preferredTimes;
    if (updatePreferenceDto.avoidDays) data.avoid_days = updatePreferenceDto.avoidDays;
    if (updatePreferenceDto.notes) data.notes = updatePreferenceDto.notes;

    return this.prisma.preference.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if exists

    return this.prisma.preference.delete({
      where: { id },
    });
  }

  async findByUser(userHash: string) {
    return this.prisma.preference.findMany({
      where: { user_hash: userHash },
      orderBy: [
        { priority: 'desc' },
        { created_at: 'desc' },
      ],
      include: {
        course: true,
      },
    });
  }

  async findByUserAndCourse(userHash: string, courseId: string) {
    return this.prisma.preference.findUnique({
      where: {
        user_hash_course_id: {
          user_hash: userHash,
          course_id: courseId,
        },
      },
      include: {
        course: true,
      },
    });
  }
}
