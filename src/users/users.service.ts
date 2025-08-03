import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto) {
    const res = await this.usersRepository.save(createUserDto)

    return {
    message: 'User created successfully',
    user: res
  };
  }

  findAll() {
    const users = this.usersRepository.find()
    return users;
  }

  findOne(id: number) {
    const user = this.usersRepository.findOneBy({ uid: id });
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.usersRepository.update({ uid: id }, updateUserDto);
    const data = this.usersRepository.findOneBy({ uid: id });
    return {
      message: `This action updates a #${id} user`,
      res: user,
      updateddata:data

    };
  }

  remove(id: number) {
    const user = this.usersRepository.delete({uid:id})
    return `This action removes a #${id} user`;
  }
}
