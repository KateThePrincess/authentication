import { Injectable } from '@nestjs/common';

export type User = {
  userID: number;
  username: string;
  password: string;
};

const users: User[] = [
  {
    userID: 1,
    username: 'Usero1',
    password: 'haslo',
  },
  {
    userID: 2,
    username: 'Usero2',
    password: 'haslo',
  },
];
@Injectable()
export class UsersService {
  async findUserByName(username: string): Promise<User | undefined> {
    return users.find((user) => user.username === username);
  }
}
