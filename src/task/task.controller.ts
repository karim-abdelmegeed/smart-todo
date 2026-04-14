import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Delete,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { plainToInstance } from 'class-transformer';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskEntity } from './dto/task-entity.dto';

@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  async create(@Body() dto: CreateTaskDto) {
    const user = await this.taskService.createTask(dto);
    return plainToInstance(TaskEntity, user);
  }

  @Get('')
  async getAll(@Query('user_id') user_id: string) {
    if (!user_id) {
      throw new BadRequestException('user_id is required');
    }
    const tasks = await this.taskService.getUserTasks(user_id);
    return plainToInstance(TaskEntity, tasks);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    return this.taskService.deleteTask(id);
  }
}
