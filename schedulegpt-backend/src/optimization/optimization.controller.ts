import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OptimizationService } from './optimization.service';
import { CreateOptimizationJobDto, OptimizationRequestDto } from './dto/optimization.dto';

@ApiTags('optimization')
@Controller('optimization')
export class OptimizationController {
  constructor(private readonly optimizationService: OptimizationService) {}

  @Post('optimize')
  @ApiOperation({ summary: 'Generate optimized schedule using AI' })
  @ApiResponse({ status: 201, description: 'Optimization started' })
  optimize(@Body() optimizationDto: OptimizationRequestDto) {
    return this.optimizationService.optimizeSchedule(optimizationDto);
  }

  @Post('jobs')
  @ApiOperation({ summary: 'Create optimization job' })
  @ApiResponse({ status: 201, description: 'Job created' })
  createJob(@Body() createJobDto: CreateOptimizationJobDto) {
    return this.optimizationService.createJob(createJobDto);
  }

  @Get('jobs')
  @ApiOperation({ summary: 'Get all optimization jobs' })
  @ApiResponse({ status: 200, description: 'List of jobs' })
  findAllJobs(@Query('userHash') userHash?: string) {
    return this.optimizationService.findAllJobs(userHash);
  }

  @Get('jobs/:id')
  @ApiOperation({ summary: 'Get optimization job by ID' })
  @ApiResponse({ status: 200, description: 'Job details' })
  findOneJob(@Param('id') id: string) {
    return this.optimizationService.findOneJob(id);
  }

  @Get('history/:userHash')
  @ApiOperation({ summary: 'Get optimization history for user' })
  @ApiResponse({ status: 200, description: 'User optimization history' })
  getHistory(@Param('userHash') userHash: string) {
    return this.optimizationService.getOptimizationHistory(userHash);
  }
}
