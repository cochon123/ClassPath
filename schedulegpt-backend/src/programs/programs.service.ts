import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateProgramDto, UpdateProgramDto } from './dto/program.dto';

@Injectable()
export class ProgramsService {
  constructor(private prisma: PrismaService) {}

  async create(createProgramDto: CreateProgramDto) {
    return this.prisma.program.create({
      data: {
        id: createProgramDto.code, // Use code as ID
        name: createProgramDto.name,
        code: createProgramDto.code,
        description: createProgramDto.description,
        semesters: createProgramDto.semesters,
        totalCredits: createProgramDto.totalCredits,
      },
    });
  }

  async findAll() {
    return this.prisma.program.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        courses: true,
      },
    });
  }

  async findOne(id: string) {
    const program = await this.prisma.program.findUnique({
      where: { id },
      include: {
        courses: true,
      },
    });

    if (!program) {
      throw new NotFoundException(`Program with ID ${id} not found`);
    }

    return program;
  }

  async update(id: string, updateProgramDto: UpdateProgramDto) {
    await this.findOne(id); // Check if exists

    return this.prisma.program.update({
      where: { id },
      data: updateProgramDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Check if exists

    return this.prisma.program.delete({
      where: { id },
    });
  }

  async findByCode(code: string) {
    return this.prisma.program.findUnique({
      where: { code },
      include: {
        courses: true,
      },
    });
  }
}
