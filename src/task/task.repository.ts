import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskRepository {
  constructor(private prisma: PrismaService) {}

  deleteTask(id: number) {
    return this.prisma.task.delete({ where: { id } });
  }
  getUserTasks(userId: string) {
    return this.prisma.task.findMany({
      where: {
        user: {
          id: parseInt(userId),
        },
      },
    });
  }

  create(taskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        name: taskDto.name,
        description: taskDto.description,
        user_id: parseInt(taskDto.user_id),
      },
    });
  }
}
