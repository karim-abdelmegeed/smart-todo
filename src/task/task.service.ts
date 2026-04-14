import { Injectable } from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskService {
  constructor(private taskRepo: TaskRepository) {}

  async createTask(dto: CreateTaskDto) {
    const task = await this.taskRepo.create(dto);
    return task;
  }

  getUserTasks(userId: string) {
    return this.taskRepo.getUserTasks(userId);
  }

  deleteTask(id: string) {
    return this.taskRepo.deleteTask(parseInt(id));
  }
}
