import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min } from 'class-validator';

export class CreatePreferenceDto {
  @ApiProperty({ description: 'Anonymous user identifier (MD5 hash)' })
  @IsString()
  userHash: string;

  @ApiProperty({ description: 'Course ID' })
  @IsString()
  courseId: string;

  @ApiProperty({ description: 'Priority level (1-3)', default: 1, example: 2 })
  @IsOptional()
  @IsInt()
  @Min(1)
  priority?: number;

  @ApiProperty({ description: 'Preferred time slots (JSON array)', required: false })
  @IsOptional()
  @IsString()
  preferredTimes?: string;

  @ApiProperty({ description: 'Days to avoid (JSON array)', required: false })
  @IsOptional()
  @IsString()
  avoidDays?: string;

  @ApiProperty({ description: 'Additional notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdatePreferenceDto {
  @ApiProperty({ description: 'Priority level (1-3)', required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  priority?: number;

  @ApiProperty({ description: 'Preferred time slots (JSON array)', required: false })
  @IsOptional()
  @IsString()
  preferredTimes?: string;

  @ApiProperty({ description: 'Days to avoid (JSON array)', required: false })
  @IsOptional()
  @IsString()
  avoidDays?: string;

  @ApiProperty({ description: 'Additional notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
