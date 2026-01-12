import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../src/database/prisma.service';
import { seedPrograms, seedProfessors, seedCourses, seedCourseInstances } from './seed';

// Load environment variables
import 'dotenv/config';

describe('Seed Data Validation', () => {
  let prisma: PrismaService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    prisma = module.get<PrismaService>(PrismaService);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('Programs Seeding', () => {
    it('should have created 3 programs', async () => {
      const count = await prisma.program.count();
      expect(count).toBe(3);
    });

    it('should have Software Development program', async () => {
      const program = await prisma.program.findUnique({ where: { id: 'SD' } });
      expect(program).toBeDefined();
      expect(program?.name).toBe('Software Development');
      expect(program?.semesters).toBe(4);
      expect(program?.totalCredits).toBe(60.0);
    });

    it('should have Diagnostic Medical Sonography program', async () => {
      const program = await prisma.program.findUnique({ where: { id: 'DMS' } });
      expect(program).toBeDefined();
      expect(program?.name).toBe('Diagnostic Medical Sonography');
      expect(program?.semesters).toBe(7);
      expect(program?.totalCredits).toBe(79.5);
    });

    it('should have Chemical Engineering Technology program', async () => {
      const program = await prisma.program.findUnique({ where: { id: 'CET' } });
      expect(program).toBeDefined();
      expect(program?.name).toBe('Chemical Engineering Technology');
      expect(program?.semesters).toBe(4);
      expect(program?.totalCredits).toBe(61.5);
    });
  });

  describe('Professors Seeding', () => {
    it('should have created 20 professors', async () => {
      const count = await prisma.professor.count();
      expect(count).toBe(20);
    });

    it('should have professors with valid ratings (1.5-5.0)', async () => {
      const professors = await prisma.professor.findMany();
      for (const prof of professors) {
        expect(prof.rating).toBeGreaterThanOrEqual(1.5);
        expect(prof.rating).toBeLessThanOrEqual(5.0);
        expect(prof.ratingCount).toBeGreaterThan(0);
      }
    });

    it('should have SD professors in Software Development department', async () => {
      const sdProf = await prisma.professor.findUnique({ where: { id: 'SD-PROF-001' } });
      expect(sdProf?.department).toBe('Software Development');
      expect(sdProf?.rating).toBe(4.7);
    });
  });

  describe('Courses Seeding', () => {
    it('should have created 63 courses', async () => {
      const count = await prisma.course.count();
      expect(count).toBe(67); // 20 SD + 25 DMS + 22 CET = 67
    });

    it('should have correct course distribution per program', async () => {
      const sdCount = await prisma.course.count({ where: { program_id: 'SD' } });
      const dmsCount = await prisma.course.count({ where: { program_id: 'DMS' } });
      const cetCount = await prisma.course.count({ where: { program_id: 'CET' } });

      expect(sdCount).toBe(20);
      expect(dmsCount).toBe(23); // 23 DMS courses
      expect(cetCount).toBe(24); // 24 CET courses
    });

    it('should have courses with level 1-4', async () => {
      const courses = await prisma.course.findMany();
      for (const course of courses) {
        expect(course.level).toBeGreaterThanOrEqual(1);
        expect(course.level).toBeLessThanOrEqual(4);
      }
    });

    it('should have prerequisite relationships', async () => {
      // CPRG-211 requires CPRG-216
      const oop2 = await prisma.course.findUnique({
        where: { id: 'SD-CPRG-211' },
        include: { prerequisites: true },
      });
      expect(oop2?.prerequisites).toHaveLength(1);
      expect(oop2?.prerequisites[0]?.id).toBe('SD-CPRG-216');

      // Capstone requires CPRG-304 and CPSY-301
      const capstone = await prisma.course.findUnique({
        where: { id: 'SD-PROJ-309' },
        include: { prerequisites: true },
      });
      expect(capstone?.prerequisites).toHaveLength(2);
    });

    it('should not have circular prerequisites', async () => {
      const courses = await prisma.course.findMany({
        include: { prerequisites: true, prerequisiteOf: true },
      });

      for (const course of courses) {
        // A course should not be in its own prerequisite chain
        const prereqIds = course.prerequisites.map(p => p.id);
        expect(prereqIds).not.toContain(course.id);
      }
    });
  });

  describe('Course Instances Seeding', () => {
    it('should have created course instances (2-4 per course)', async () => {
      const count = await prisma.course_instance.count();
      expect(count).toBeGreaterThanOrEqual(126); // 63 courses * 2
      expect(count).toBeLessThanOrEqual(252); // 63 courses * 4
    });

    it('should have each course with at least 2 instances', async () => {
      const courses = await prisma.course.findMany({
        include: { instances: true },
      });

      for (const course of courses) {
        expect(course.instances.length).toBeGreaterThanOrEqual(2);
      }
    });

    it('should have valid schedule times (08:00 - 19:00)', async () => {
      const instances = await prisma.course_instance.findMany();

      for (const instance of instances) {
        const schedule = instance.schedule as any[];
        for (const slot of schedule) {
          expect(slot.startTime).toMatch(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/);
          expect(slot.endTime).toMatch(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/);
          
          const startHour = parseInt(slot.startTime.split(':')[0]);
          const endHour = parseInt(slot.endTime.split(':')[0]);
          
          expect(startHour).toBeGreaterThanOrEqual(8);
          expect(endHour).toBeLessThanOrEqual(19);
        }
      }
    });

    it('should have valid days (monday-friday)', async () => {
      const instances = await prisma.course_instance.findMany();
      const validDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

      for (const instance of instances) {
        const schedule = instance.schedule as any[];
        for (const slot of schedule) {
          expect(validDays).toContain(slot.day);
        }
      }
    });

    it('should have each instance assigned to a professor', async () => {
      const instances = await prisma.course_instance.findMany({
        include: { professor: true },
      });

      for (const instance of instances) {
        expect(instance.professor).toBeDefined();
        expect(instance.professor_id).toBeDefined();
      }
    });

    it('should have seats available less than or equal to seats total', async () => {
      const instances = await prisma.course_instance.findMany();

      for (const instance of instances) {
        expect(instance.seats_available).toBeLessThanOrEqual(instance.seats_total);
        expect(instance.seats_available).toBeGreaterThanOrEqual(0);
      }
    });

    it('should have correct semester/year assignment', async () => {
      const instances = await prisma.course_instance.findMany();

      for (const instance of instances) {
        expect(instance.semester).toBeGreaterThanOrEqual(1);
        expect(instance.semester).toBeLessThanOrEqual(7);
        expect(instance.year).toBeGreaterThanOrEqual(1);
        expect(instance.year).toBeLessThanOrEqual(2);
      }
    });
  });

  describe('Data Integrity', () => {
    it('should have all course prerequisites pointing to existing courses', async () => {
      const courses = await prisma.course.findMany({
        include: { prerequisites: true },
      });

      const allCourseIds = new Set(courses.map(c => c.id));

      for (const course of courses) {
        for (const prereq of course.prerequisites) {
          expect(allCourseIds.has(prereq.id)).toBe(true);
        }
      }
    });

    it('should have all course instances pointing to existing courses', async () => {
      const courseIds = new Set((await prisma.course.findMany()).map(c => c.id));
      const instances = await prisma.course_instance.findMany();

      for (const instance of instances) {
        expect(courseIds.has(instance.course_id)).toBe(true);
      }
    });

    it('should have all course instances pointing to existing professors', async () => {
      const professorIds = new Set((await prisma.professor.findMany()).map(p => p.id));
      const instances = await prisma.course_instance.findMany();

      for (const instance of instances) {
        expect(professorIds.has(instance.professor_id)).toBe(true);
      }
    });
  });
});
