import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async create(
    email: string,
    password: string, // ⚠️ YA viene hasheado
    role: 'USER' | 'ADMIN' = 'USER',
  ) {
    const user = new this.userModel({
      email,
      password,
      role,
      isActive: true,
    });

    return user.save();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email, isActive: true });
  }
}
