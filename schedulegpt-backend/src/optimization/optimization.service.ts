import { Injectable, NotFoundException } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PrismaService } from '../database/prisma.service';
import { CreateOptimizationJobDto, OptimizationRequestDto } from './dto/optimization.dto';

@Injectable()
export class OptimizationService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor(private prisma: PrismaService) {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
    this.model = this.genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'models/gemini-3-flash-preview' });
  }

  async createJob(createJobDto: CreateOptimizationJobDto) {
    return this.prisma.optimization_job.create({
      data: {
        ...createJobDto,
        user_hash: createJobDto.userHash,
        schedule_id: createJobDto.scheduleId,
        status: 'pending',
      },
    });
  }

  async findAllJobs(userHash?: string) {
    return this.prisma.optimization_job.findMany({
      where: userHash ? { user_hash: userHash } : undefined,
      orderBy: { created_at: 'desc' },
    });
  }

  async findOneJob(id: string) {
    const job = await this.prisma.optimization_job.findUnique({
      where: { id },
    });

    if (!job) {
      throw new NotFoundException(`Optimization job with ID ${id} not found`);
    }

    return job;
  }

  async optimizeSchedule(optimizationDto: OptimizationRequestDto) {
    // Create optimization job
    const job = await this.prisma.optimization_job.create({
      data: {
        user_hash: 'temp-user',
        schedule_id: optimizationDto.scheduleId,
        status: 'processing',
        parameters: JSON.stringify(optimizationDto),
        started_at: new Date(),
      },
    });

    try {
      // Get course details
      const courses = await this.prisma.course.findMany({
        where: {
          id: { in: optimizationDto.courseIds },
        },
        include: {
          program: true,
        },
      });

      // Get user preferences if provided
      const userPreferences = optimizationDto.preferences
        ? JSON.parse(optimizationDto.preferences)
        : {};

      // Get constraints if provided
      const constraints = optimizationDto.constraints
        ? JSON.parse(optimizationDto.constraints)
        : {};

      // Create prompt for Gemini
      const prompt = this.buildOptimizationPrompt(courses, userPreferences, constraints);

      // Call Gemini API
      const result = await this.generateOptimization(prompt);

      // Update job with result
      const updatedJob = await this.prisma.optimization_job.update({
        where: { id: job.id },
        data: {
          status: 'completed',
          result: result,
          completed_at: new Date(),
        },
      });

      return updatedJob;
    } catch (error) {
      // Update job with error
      await this.prisma.optimization_job.update({
        where: { id: job.id },
        data: {
          status: 'failed',
          error: error.message,
          completed_at: new Date(),
        },
      });

      throw error;
    }
  }

  private buildOptimizationPrompt(courses: any[], preferences: any, constraints: any): string {
    // Build course list with level and credits
    const courseList = courses.map((c) =>
      `- ${c.code}: ${c.name} (${c.credits} credits, Level ${c.level})`
    ).join('\n');

    // Build prerequisites list
    const coursesWithPrereqs = courses.filter((c) => c.prerequisites?.length > 0);
    const prerequisitesList = coursesWithPrereqs.length > 0
      ? coursesWithPrereqs.map((c) =>
          `- ${c.code} requires: ${c.prerequisites.map((p: any) => p.code).join(', ')}`
        ).join('\n')
      : '- No prerequisites defined';

    // Build professor ratings for instances
    const professorRatings = courses
      .filter((c) => c.instances?.length > 0)
      .map((c) => {
        const instance = c.instances[0];
        if (instance.professor) {
          return `- ${c.code}: Professor ${instance.professor.firstName} ${instance.professor.lastName} (${instance.professor.rating}/5.0)`;
        }
        return `- ${c.code}: Professor TBD`;
      })
      .join('\n');

    return `
You are an AI-powered academic schedule optimizer. Given the following courses and user preferences, generate an optimized weekly schedule.

Programs and Courses:
${courseList}

Course Prerequisites:
${prerequisitesList}

Professor Ratings:
${professorRatings}

User Preferences:
${Object.entries(preferences).map(([key, value]) => `- ${key}: ${value}`).join('\n')}

Constraints:
${Object.entries(constraints).map(([key, value]) => `- ${key}: ${value}`).join('\n')}

Generate a JSON response with the following structure:
{
  "schedule": [
    {
      "day": "monday",
      "startTime": "09:00",
      "endTime": "10:30",
      "courseCode": "CPRG-216",
      "courseName": "Object-Oriented Programming II",
      "professor": "Professor Name",
      "rating": 4.5,
      "classroom": "Room 101"
    }
  ],
  "totalCredits": 15,
  "totalHours": 20,
  "justification": "This schedule was optimized considering professor ratings, course prerequisites, and your time preferences...",
  "prerequisitesSatisfied": true,
  "warnings": []
}

Requirements:
1. Ensure all course prerequisites are satisfied (student must take courses in correct order)
2. Consider professor ratings when selecting course instances
3. No course overlaps on the same day
4. Balance the workload across the week
5. Leave time for breaks between classes (minimum 10 minutes)
6. Respect user preferences for preferred/avoided times
7. Start optimization response with "OPTIMIZATION_RESULT:" followed by the JSON only (no other text)
`;
  }

  private async generateOptimization(prompt: string): Promise<string> {
    try {
      const result = await this.model.generateContent(prompt);
      const response = result.response;
      const text = response.text();

      // Extract JSON from the response
      const jsonMatch = text.match(/OPTIMIZATION_RESULT:\s*(\{[\s\S]*\})/);

      if (jsonMatch) {
        return jsonMatch[1];
      }

      // Fallback: try to parse the whole response as JSON
      try {
        JSON.parse(text);
        return text;
      } catch {
        throw new Error('Failed to parse optimization result from AI');
      }
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error(`AI optimization failed: ${error.message}`);
    }
  }

  async getOptimizationHistory(userHash: string) {
    return this.prisma.optimization_job.findMany({
      where: { user_hash: userHash },
      orderBy: { created_at: 'desc' },
      take: 10,
    });
  }
}
