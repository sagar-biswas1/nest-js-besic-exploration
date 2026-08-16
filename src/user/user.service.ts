import { Injectable, NotFoundException } from '@nestjs/common';
import { UserLogger } from './user.logger';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  constructor(private readonly userLogger: UserLogger) {}
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'user@gmail.com' },
  ];

  getUsers(name: string): Promise<User[]> {
    // this.userLogger.log(`Fetching users with name: ${name}`);
    if (!name) {
      return Promise.resolve(this.users);
    }
    return Promise.resolve(
      this.users.filter((user) =>
        user.name.toLowerCase().includes(name.toLowerCase()),
      ),
    );
  }

  getUserById(id: number): Promise<User | undefined> {
    this.userLogger.log(`Fetching user with id: ${id}`);
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return Promise.resolve(user);
  }

  createUser(user: Partial<User>): Promise<User> {
    const newUser: User = {
      id: this.users.length + 1,
      name: user.name ?? '',
      email: user.email ?? '',
    };
    this.users.push(newUser);
    return Promise.resolve(newUser);
  }

  updateUser(
    id: number,
    updatedUser: Partial<User>,
  ): Promise<User | undefined> {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return Promise.resolve(undefined);
    }
    this.users[userIndex] = { ...this.users[userIndex], ...updatedUser };
    return Promise.resolve(this.users[userIndex]);
  }
  deleteUser(id: string): Promise<{ message: string }> {
    if (!id) {
      return Promise.resolve({ message: 'User id is required' });
    }

    const userIndex = this.users.findIndex((user) => user.id === parseInt(id));
    if (userIndex === -1) {
      return Promise.resolve({ message: `User with id ${id} not found` });
    }
    this.users.splice(userIndex, 1);
    return Promise.resolve({
      message: `User with id ${id} deleted successfully`,
    });
  }
}
