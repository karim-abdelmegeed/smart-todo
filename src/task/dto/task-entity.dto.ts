import { Exclude } from 'class-transformer';

export class TaskEntity {
  id: number;
  name: string;
  email: string;
  @Exclude()
  password: string;
}
