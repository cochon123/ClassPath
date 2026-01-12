import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ProgramsModule } from './programs/programs.module';
import { CoursesModule } from './courses/courses.module';
import { SchedulesModule } from './schedules/schedules.module';
import { PreferencesModule } from './preferences/preferences.module';
import { OptimizationModule } from './optimization/optimization.module';
import { ProfessorsModule } from './professors/professors.module';
import { CourseInstancesModule } from './course-instances/course-instances.module';

@Module({
  imports: [
    DatabaseModule,
    ProgramsModule,
    CoursesModule,
    SchedulesModule,
    PreferencesModule,
    OptimizationModule,
    ProfessorsModule,
    CourseInstancesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
