import { Module } from '@nestjs/common';
import { CourseInstancesService } from './course-instances.service';
import { CourseInstancesController } from './course-instances.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [CourseInstancesController],
  providers: [CourseInstancesService],
  exports: [CourseInstancesService],
})
export class CourseInstancesModule {}
