import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, Min, IsEnum, IsOptional } from 'class-validator';

export class CreateScheduleDto {
  @ApiProperty({ description: 'Anonymous user identifier (MD5 hash)' })
  @IsString()
  userHash: string;

  @ApiProperty({ description: 'Semester number (1-8)', example: 1 })
  @IsInt()
  @Min(1)
  semester: number;

  @ApiProperty({ description: 'Academic year', example: 2024 })
  @IsInt()
  @Min(2020)
  year: number;

  @ApiProperty({ description: 'Schedule status', default: 'draft', enum: ['draft', 'generated', 'locked'] })
  @IsOptional()
  @IsEnum(['draft', 'generated', 'locked'])
  status?: string;
}

export class UpdateScheduleDto {
  @ApiProperty({ description: 'Schedule status', enum: ['draft', 'generated', 'locked'], required: false })
  @IsOptional()
  @IsEnum(['draft', 'generated', 'locked'])
  status?: string;
}

export class CreateScheduledSessionDto {
  @ApiProperty({ description: 'Course ID' })
  @IsString()
  courseId: string;

  @ApiProperty({ description: 'Day of week (1-7, Monday-Sunday)', example: 1 })
  @IsInt()
  @Min(1)
  dayOfWeek: number;

  @ApiProperty({ description: 'Start time (HH:MM)', example: '09:00' })
  @IsString()
  startTime: string;

  @ApiProperty({ description: 'End time (HH:MM)', example: '10:30' })
  @IsString()
  endTime: string;

  @ApiProperty({ description: 'Room number', required: false })
  @IsOptional()
  @IsString()
  room?: string;
}

export class UpdateScheduledSessionDto {
  @ApiProperty({ description: 'Day of week (1-7, Monday-Sunday)', required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  dayOfWeek?: number;

  @ApiProperty({ description: 'Start time (HH:MM)', required: false })
  @IsOptional()
  @IsString()
  startTime?: string;

  @ApiProperty({ description: 'End time (HH:MM)', required: false })
  @IsOptional()
  @IsString()
  endTime?: string;

  @ApiProperty({ description: 'Room number', required: false })
  @IsOptional()
  @IsString()
  room?: string;
}
