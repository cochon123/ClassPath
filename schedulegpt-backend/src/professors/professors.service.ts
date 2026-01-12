import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateProfessorDto, UpdateProfessorDto, ProfessorQueryDto } from './dto/professor.dto';

@Injectable()
export class ProfessorsService {
  constructor(private prisma: PrismaService) {}

  async create(createProfessorDto: CreateProfessorDto) {
    return this.prisma.professor.create({
      data: {
        id: `${createProfessorDto.department.substring(0, 2).toUpperCase()}-PROF-${Date.now()}`,
        firstName: createProfessorDto.firstName,
        lastName: createProfessorDto.lastName,
        department: createProfessorDto.department,
        rating: createProfessorDto.rating,
        ratingCount: createProfessorDto.ratingCount,
        email: createProfessorDto.email,
        bio: createProfessorDto.bio,
      },
    });
  }

  async findAll(query?: ProfessorQueryDto) {
    const where: any = {};

    if (query?.department) {
      where.department = { contains: query.department };
    }

    if (query?.minRating !== undefined || query?.maxRating !== undefined) {
      where.rating = {};
      if (query.minRating !== undefined) {
        where.rating.gte = query.minRating;
      }
      if (query.maxRating !== undefined) {
        where.rating.lte = query.maxRating;
      }
    }

    return this.prisma.professor.findMany({
      where,
      orderBy: { [query?.sortBy || 'rating']: query?.sortOrder || 'desc' },
      include: {
        courses: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const professor = await this.prisma.professor.findUnique({
      where: { id },
      include: {
        courses: {
          include: {
            course: {
              include: {
                program: true,
              },
            },
          },
        },
      },
    });

    if (!professor) {
      throw new NotFoundException(`Professor with ID ${id} not found`);
    }

    return professor;
  }

  async update(id: string, updateProfessorDto: UpdateProfessorDto) {
    await this.findOne(id); // Check if exists

    return this.prisma.professor.update({
      where: { id },
      data: updateProfessorDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if exists

    return this.prisma.professor.delete({
      where: { id },
    });
  }

  async findByDepartment(department: string) {
    return this.prisma.professor.findMany({
      where: { department: { contains: department } },
      orderBy: { rating: 'desc' },
    });
  }

  async findByRatingRange(minRating: number, maxRating: number) {
    return this.prisma.professor.findMany({
      where: {
        rating: {
          gte: minRating,
          lte: maxRating,
        },
      },
      orderBy: { rating: 'desc' },
    });
  }

  async findByProgram(programId: string) {
    // Find professors who teach courses in a specific program
    const courses = await this.prisma.course.findMany({
      where: { program_id: programId },
      select: { id: true },
    });

    const courseIds = courses.map(c => c.id);

    return this.prisma.professor.findMany({
      where: {
        courses: {
          some: {
            course_id: { in: courseIds },
          },
        },
      },
      orderBy: { rating: 'desc' },
      include: {
        courses: {
          where: {
            course_id: { in: courseIds },
          },
          include: {
            course: true,
          },
        },
      },
    });
  }

  async getStatistics() {
    const [total, avgRating, byDepartment] = await Promise.all([
      this.prisma.professor.count(),
      this.prisma.professor.aggregate({
        _avg: { rating: true },
      }),
      this.prisma.professor.groupBy({
        by: ['department'],
        _count: { id: true },
        _avg: { rating: true },
      }),
    ]);

    return {
      total,
      averageRating: avgRating._avg.rating || 0,
      byDepartment,
    };
  }
}
