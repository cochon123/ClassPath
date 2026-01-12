import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto, UpdateScheduleDto } from './dto/schedule.dto';

@ApiTags('schedules')
@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  // Schedule endpoints
  @Post()
  @ApiOperation({ summary: 'Create a new schedule' })
  @ApiResponse({ status: 201, description: 'Schedule created successfully' })
  createSchedule(@Body() createScheduleDto: CreateScheduleDto) {
    return this.schedulesService.createSchedule(createScheduleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all schedules' })
  @ApiResponse({ status: 200, description: 'List of schedules' })
  findAllSchedules(@Query('userHash') userHash?: string) {
    return this.schedulesService.findAllSchedules(userHash);
  }

  @Get('user/:userHash')
  @ApiOperation({ summary: 'Get schedules by user' })
  @ApiResponse({ status: 200, description: 'User schedules' })
  findSchedulesByUser(@Param('userHash') userHash: string) {
    return this.schedulesService.findSchedulesByUser(userHash);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get schedule by ID' })
  @ApiResponse({ status: 200, description: 'Schedule found' })
  findOneSchedule(@Param('id') id: string) {
    return this.schedulesService.findOneSchedule(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update schedule' })
  @ApiResponse({ status: 200, description: 'Schedule updated' })
  updateSchedule(@Param('id') id: string, @Body() updateScheduleDto: UpdateScheduleDto) {
    return this.schedulesService.updateSchedule(id, updateScheduleDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete schedule' })
  @ApiResponse({ status: 204, description: 'Schedule deleted' })
  removeSchedule(@Param('id') id: string) {
    return this.schedulesService.removeSchedule(id);
  }

  // Course Instance endpoints (new)
  @Post(':scheduleId/course-instances/:courseInstanceId')
  @ApiOperation({ summary: 'Add course instance to schedule' })
  @ApiResponse({ status: 201, description: 'Course instance added to schedule' })
  addCourseInstanceToSchedule(
    @Param('scheduleId') scheduleId: string,
    @Param('courseInstanceId') courseInstanceId: string,
  ) {
    return this.schedulesService.addCourseInstanceToSchedule(scheduleId, courseInstanceId);
  }

  @Delete(':scheduleId/course-instances/:courseInstanceId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove course instance from schedule' })
  @ApiResponse({ status: 204, description: 'Course instance removed from schedule' })
  removeCourseInstanceFromSchedule(
    @Param('scheduleId') scheduleId: string,
    @Param('courseInstanceId') courseInstanceId: string,
  ) {
    return this.schedulesService.removeCourseInstanceFromSchedule(scheduleId, courseInstanceId);
  }
}