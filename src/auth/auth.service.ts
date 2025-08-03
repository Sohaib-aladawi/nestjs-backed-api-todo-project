import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { User } from 'src/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private authRepository: Repository<User>,
    private jwtService: JwtService
  ) {}

  // For passport local strategy
  async validateUser({ username, password }: CreateAuthDto): Promise<any> {
    const findUser = await this.authRepository.findOne({ 
      where: { username: username } 
    });

    if (!findUser) {
      return null;
    }

    if (findUser.hashpassword !== password) {
      return null;
    }

    const { hashpassword, ...result } = findUser;
    return result;
  }

  // For login endpoint
  async login(user: any) {
    const payload = { 
      id: user.uid,
      username: user.username, 
      email: user.email 
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: user
    };
  }

  // Keep your original method for direct use
  async validUser({ username, password }: CreateAuthDto) {
    const findUser = await this.authRepository.findOne({ 
      where: { username: username } 
    });

    if (!findUser) {
      throw new UnauthorizedException('User not found');
    }

    if (findUser.hashpassword !== password) {
      throw new UnauthorizedException('Invalid password');
    }

    const { hashpassword, ...user } = findUser;

    const payload = { 
      id: findUser.uid,
      username: findUser.username, 
      email: findUser.email 
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: user
    };
  }
}
