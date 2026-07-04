import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateTaskDto, UpdateTaskDto } from '../orchestration/dto/orchestration.dto';
import { TasksService } from './tasks.service';
@ApiTags('family-tasks') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'tasks', version: '1' })
export class TasksController {
  constructor(private readonly tasks: TasksService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateTaskDto) { return this.tasks.create(user.id, dto); }
  @Get('family/:familyId') list(@Param('familyId') id: string, @CurrentUser() user: AuthenticatedUser) { return this.tasks.list(id, user.id); }
  @Patch(':id') update(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateTaskDto) { return this.tasks.update(id, user.id, dto); }
}
