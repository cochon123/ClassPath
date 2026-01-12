import { IsString, IsNumber, IsInt, IsArray, IsOptional, ValidateNested, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class ScheduleSlotDto {
  @IsString()
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';

  @IsString()
  // eslint-disable-next-line prettier/prettier
  startTime: string; // "HH:MM" format

  @IsString()
  // eslint-disable-next-line prettier/prettier
  endTime: string; // "HH:MM" format
}

export class CreateCourseInstanceDto {
  @IsString()
  courseId: string;

  @IsString()
  professorId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ScheduleSlotDto)
  schedule: ScheduleSlotDto[];

  @IsOptional()
  @IsString()
  classroom?: string;

  @IsInt()
  @Min(0)
  seatsTotal: number;

  @IsInt()
  @Min(0)
  seatsAvailable: number;

  @IsInt()
  @Min(1)
  @Max(8)
  semester: number;

  @IsInt()
  @Min(1)
  @Max(5)
  year: number;
}

export class UpdateCourseInstanceDto {
  @IsOptional()
  @IsString()
  professorId?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ScheduleSlotDto)
  schedule?: ScheduleSlotDto[];

  @IsOptional()
  @IsString()
  classroom?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  seatsTotal?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  seatsAvailable?: number;
}

export class CourseInstanceQueryDto {
  @IsOptional()
  @IsString()
  courseId?: string;

  @IsOptional()
  @IsString()
  professorId?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8)
  semester?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  year?: number;

  @IsOptional()
  @IsString()
  programId?: string;

  @IsOptional()
  @IsString()
  day?: string;

  @IsOptional()
  @IsString()
  available?: string; // "true" to filter by seatsAvailable > 0
}

export interface ScheduleConflict {
  courseInstance1Id: string;
  courseInstance2Id: string;
  course1Code: string;
  course2Code: string;
  day: string;
  time1: string;
  time2: string;
  overlapMinutes: number;
}
