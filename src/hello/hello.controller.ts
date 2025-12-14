import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';

// incoming requests and returning responses
// get, post, put, delete

// localhost:3000/hello

@Controller('hello')
export class HelloController {
    constructor(private readonly helloService: HelloService) {}

    @Get('get-hello')
    getHello(): string {
        return this.helloService.getHello();
    }

    @Get('user/:name')
    getHelloWithName(@Param('name') name: string): string {
        return this.helloService.getHelloWithName(name);
    }

    @Get('query') 
    getHelloWithQuery(@Query('name') name: string): string {
        return this.helloService.getHelloWithName(name || 'NodeJS');
    }
}
