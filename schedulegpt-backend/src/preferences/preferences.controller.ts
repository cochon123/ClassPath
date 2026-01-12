import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PreferencesService } from './preferences.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';

@ApiTags('preferences')
@Controller('preferences')
export class PreferencesController {
  constructor(private readonly preferencesService: PreferencesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new preference' })
  @ApiResponse({ status: 201, description: 'Preference created successfully' })
  create(@Body() createPreferenceDto: CreatePreferenceDto) {
    return this.preferencesService.create(createPreferenceDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all preferences' })
  @ApiResponse({ status: 200, description: 'List of preferences' })
  findAll(
    @Query('userHash') userHash?: string,
    @Query('courseId') courseId?: string,
  ) {
    return this.preferencesService.findAll(userHash, courseId);
  }

  @Get('user/:userHash')
  @ApiOperation({ summary: 'Get preferences by user' })
  @ApiResponse({ status: 200, description: 'User preferences' })
  findByUser(@Param('userHash') userHash: string) {
    return this.preferencesService.findByUser(userHash);
  }

  @Get('user/:userHash/course/:courseId')
  @ApiOperation({ summary: 'Get preference by user and course' })
  @ApiResponse({ status: 200, description: 'Preference found' })
  findByUserAndCourse(
    @Param('userHash') userHash: string,
    @Param('courseId') courseId: string,
  ) {
    return this.preferencesService.findByUserAndCourse(userHash, courseId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get preference by ID' })
  @ApiResponse({ status: 200, description: 'Preference found' })
  findOne(@Param('id') id: string) {
    return this.preferencesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update preference' })
  @ApiResponse({ status: 200, description: 'Preference updated' })
  update(@Param('id') id: string, @Body() updatePreferenceDto: UpdatePreferenceDto) {
    return this.preferencesService.update(id, updatePreferenceDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete preference' })
  @ApiResponse({ status: 204, description: 'Preference deleted' })
  remove(@Param('id') id: string) {
    return this.preferencesService.remove(id);
  }
}
