import { IsString, IsNumber, IsInt, IsEmail, IsOptional, Min, Max, MinLength, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateProfessorDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  firstName: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  lastName: string;

  @IsString()
  @MinLength(1)
  @MaxLength(200)
  department: string;

  @IsNumber()
  @Min(1.5)
  @Max(5.0)
  rating: number;

  @IsInt()
  @Min(0)
  ratingCount: number;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  bio?: string;
}

export class UpdateProfessorDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  lastName?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  department?: string;

  @IsOptional()
  @IsNumber()
  @Min(1.5)
  @Max(5.0)
  rating?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  ratingCount?: number;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  bio?: string;
}

export class ProfessorQueryDto {
  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(1.5)
  minRating?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Max(5.0)
  maxRating?: number;

  @IsOptional()
  @IsString()
  sortBy?: 'rating' | 'lastName' | 'department';

  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc';
}
