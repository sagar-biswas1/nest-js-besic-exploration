import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user-dto';
import { User, UserService } from './user.service';
import { RolesGuard } from 'src/guards/roles.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get()
  getUsers(@Query('name') name: string): Promise<User[]> {
    return this.userService.getUsers(name);
  }
  @Get(':id')
  getUserById(@Param('id') id: string): Promise<User | undefined> {
    return this.userService.getUserById(Number(id));
  }
  @Post()
  @UseGuards(RolesGuard)
  createUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    const newUser: Partial<User> = {
      name: createUserDto.name,
      email: createUserDto.email,
    };
    return this.userService.createUser(newUser);
  }

  @Patch(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<User | undefined> {
    return this.userService.updateUser(Number(id), updateUserDto);
  }
}
