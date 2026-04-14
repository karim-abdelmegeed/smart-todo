import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserEntity } from './dto/user-entity.dto';
import { plainToInstance } from 'class-transformer';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('')
  async create(@Body() dto: CreateUserDto) {
    const user = await this.userService.createUser(dto);
    return plainToInstance(UserEntity, user);
  }

  @Get()
  async findAll() {
    const users = await this.userService.getAllUsers();
    return plainToInstance(UserEntity, users);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.userService.getUser(id);
    return plainToInstance(UserEntity, user);
  }
}
