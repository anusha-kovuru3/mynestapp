import { Injectable } from '@nestjs/common';
import { HelloService } from 'src/hello/hello.service';

@Injectable()
export class UserService {
  // injecting services from other modules
  // hello module must export helloService
  // user module must import helll module

  constructor(private readonly helloService: HelloService) {}

  getAllUsers() {
    return [
      {
        id: 1,
        name: 'John Doe',
      },
      {
        id: 2,
        name: 'John Woks',
      },
      {
        id: 3,
        name: 'Robert Downey Jr',
      },
      {
        id: 4,
        name: 'John Mendes',
      },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUsers().find((user) => user.id === id);
    return user;
  }

  getWelcomeMessage(userId: number) {
    const user = this.getUserById(userId);

    if (!user) {
      return 'User not found';
    }

    return this.helloService.getHelloWithName(user?.name);
  }
}
