import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(private userRepo: UserRepository) {}

  async createUser(dto: CreateUserDto) {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) {
      throw new Error('User already exists');
    }
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    const userData = {
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
    };
    return this.userRepo.create(userData);
  }

  async getAllUsers() {
    return await this.userRepo.findAll();
  }

  getUser(id: string) {
    return this.userRepo.findById(parseInt(id));
  }
}
