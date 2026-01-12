import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min, IsArray } from 'class-validator';

export class CreateOptimizationJobDto {
  @ApiProperty({ description: 'Anonymous user identifier (MD5 hash)' })
  @IsString()
  userHash: string;

  @ApiProperty({ description: 'Schedule ID (optional)', required: false })
  @IsOptional()
  @IsString()
  scheduleId?: string;

  @ApiProperty({
    description: 'Optimization parameters (JSON)',
    example: JSON.stringify({ maxHoursPerDay: 6, preferredDays: [1, 2, 3, 4, 5] }),
  })
  @IsString()
  parameters: string;
}

export class OptimizationRequestDto {
  @ApiProperty({ description: 'List of course IDs to include in optimization' })
  @IsArray()
  @IsString({ each: true })
  courseIds: string[];

  @ApiProperty({ description: 'User preferences (JSON)' })
  @IsOptional()
  @IsString()
  preferences?: string;

  @ApiProperty({ description: 'Optimization constraints (JSON)' })
  @IsOptional()
  @IsString()
  constraints?: string;

  @ApiProperty({ description: 'Schedule ID (optional, for updating existing schedule)' })
  @IsOptional()
  @IsString()
  scheduleId?: string;
}
