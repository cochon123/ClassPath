import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsArray, Min, Max } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ description: 'Program ID' })
  @IsString()
  programId: string;

  @ApiProperty({ description: 'Course code', example: 'CPRG-216' })
  @IsString()
  code: string;

  @ApiProperty({ description: 'Course name' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Credit hours', example: 3 })
  @IsInt()
  @Min(1)
  credits: number;

  @ApiProperty({ description: 'Course description', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Course level (1-4)', example: 1 })
  @IsInt()
  @Min(1)
  @Max(4)
  level: number;

  @ApiProperty({ description: 'Prerequisite course IDs', required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  prerequisites?: string[];
}

export class UpdateCourseDto {
  @ApiProperty({ description: 'Program ID', required: false })
  @IsOptional()
  @IsString()
  programId?: string;

  @ApiProperty({ description: 'Course code', required: false })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiProperty({ description: 'Course name', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ description: 'Credit hours', required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  credits?: number;

  @ApiProperty({ description: 'Course description', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Course level (1-4)', required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(4)
  level?: number;

  @ApiProperty({ description: 'Prerequisite course IDs', required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  prerequisites?: string[];
}
