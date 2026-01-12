import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsNumber, Min, MinLength, MaxLength } from 'class-validator';

export class CreateProgramDto {
  @ApiProperty({ description: 'Program name' })
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  name: string;

  @ApiProperty({ description: 'Program code (used as ID)', example: 'SD' })
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  code: string;

  @ApiProperty({ description: 'Program description', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ description: 'Number of semesters', example: 4 })
  @IsInt()
  @Min(1)
  semesters: number;

  @ApiProperty({ description: 'Total credits required', example: 60.0 })
  @IsNumber()
  @Min(0)
  totalCredits: number;
}

export class UpdateProgramDto {
  @ApiProperty({ description: 'Program name', required: false })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  name?: string;

  @ApiProperty({ description: 'Program code', required: false })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  code?: string;

  @ApiProperty({ description: 'Program description', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ description: 'Number of semesters', required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  semesters?: number;

  @ApiProperty({ description: 'Total credits required', required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalCredits?: number;
}
