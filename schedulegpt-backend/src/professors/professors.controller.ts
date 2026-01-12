import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProfessorsService } from './professors.service';
import { CreateProfessorDto, UpdateProfessorDto, ProfessorQueryDto } from './dto/professor.dto';

@Controller('professors')
export class ProfessorsController {
  constructor(private readonly professorsService: ProfessorsService) {}

  @Post()
  create(@Body() createProfessorDto: CreateProfessorDto) {
    return this.professorsService.create(createProfessorDto);
  }

  @Get()
  findAll(@Query() query: ProfessorQueryDto) {
    return this.professorsService.findAll(query);
  }

  @Get('statistics')
  getStatistics() {
    return this.professorsService.getStatistics();
  }

  @Get('department/:department')
  findByDepartment(@Param('department') department: string) {
    return this.professorsService.findByDepartment(department);
  }

  @Get('program/:programId')
  findByProgram(@Param('programId') programId: string) {
    return this.professorsService.findByProgram(programId);
  }

  @Get('rating')
  findByRatingRange(
    @Query('min') minRating: string,
    @Query('max') maxRating: string,
  ) {
    return this.professorsService.findByRatingRange(
      parseFloat(minRating),
      parseFloat(maxRating),
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.professorsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProfessorDto: UpdateProfessorDto,
  ) {
    return this.professorsService.update(id, updateProfessorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.professorsService.remove(id);
  }
}
