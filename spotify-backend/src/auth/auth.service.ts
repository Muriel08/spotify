import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // 🔐 LOGIN
  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordValid = await bcrypt.compare(password, user.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  // 📝 REGISTER
  async register(
    email: string,
    password: string,
    role: 'USER' | 'ADMIN' = 'USER',
  ) {
    const userExists = await this.usersService.findByEmail(email);

    if (userExists) {
      throw new UnauthorizedException('El usuario ya existe');
    }

    // 🔒 Hashear password antes de guardar
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.usersService.create(
      email,
      hashedPassword,
      role,
    );

    return {
      message: 'Usuario creado correctamente',
      userId: user._id,
    };
  }
}
