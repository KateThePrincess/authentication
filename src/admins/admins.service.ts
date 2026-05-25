import { Injectable } from '@nestjs/common';

export type Admin = {
  adminID: number;
  adminname: string;
  password: string;
};

const users: Admin[] = [
  {
    adminID: 1,
    adminname: 'Usero1',
    password: 'haslo',
  },
  {
    adminID: 2,
    adminname: 'Usero2',
    password: 'haslo',
  },
];
@Injectable()
export class AdminsService {
  async findUserByName(adminname: string): Promise<Admin | undefined> {
    return users.find((user) => user.adminname === adminname);
  }
}
