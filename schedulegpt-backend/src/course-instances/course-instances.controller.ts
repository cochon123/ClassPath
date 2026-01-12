import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CourseInstancesService } from './course-instances.service';
import { CreateCourseInstanceDto, UpdateCourseInstanceDto, CourseInstanceQueryDto } from './dto/course-instance.dto';

@Controller('course-instances')
export class CourseInstancesController {
  constructor(private readonly courseInstancesService: CourseInstancesService) {}

  @Post()
  create(@Body() createCourseInstanceDto: CreateCourseInstanceDto) {
    return this.courseInstancesService.create(createCourseInstanceDto);
  }

  @Get()
  findAll(@Query() query: CourseInstanceQueryDto) {
    return this.courseInstancesService.findAll(query);
  }

  @Get('statistics')
  getStatistics(@Query('programId') programId?: string) {
    return this.courseInstancesService.getStatistics(programId);
  }

  @Get('course/:courseId')
  findByCourse(@Param('courseId') courseId: string) {
    return this.courseInstancesService.findByCourse(courseId);
  }

  @Get('program/:programId')
  findByProgram(
    @Param('programId') programId: string,
    @Query('semester') semester?: string,
    @Query('year') year?: string,
  ) {
    return this.courseInstancesService.findByProgram(
      programId,
      semester ? parseInt(semester) : undefined,
      year ? parseInt(year) : undefined,
    );
  }

  @Get('available')
  findAvailable(
    @Query('programId') programId: string,
    @Query('semester') semester: string,
    @Query('year') year?: string,
  ) {
    return this.courseInstancesService.findAvailable(
      programId,
      parseInt(semester),
      year ? parseInt(year) : undefined,
    );
  }

  @Get('professor/:professorId')
  findByProfessor(@Param('professorId') professorId: string) {
    return this.courseInstancesService.findByProfessor(professorId);
  }

  @Post('check-conflicts')
  checkScheduleConflicts(@Body() body: { courseInstanceIds: string[] }) {
    return this.courseInstancesService.checkScheduleConflicts(body.courseInstanceIds);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.courseInstancesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCourseInstanceDto: UpdateCourseInstanceDto,
  ) {
    return this.courseInstancesService.update(id, updateCourseInstanceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.courseInstancesService.remove(id);
  }
}
