import { Controller, Get, Post, Body, Patch, Param, Delete, Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { NATS_SERVICE } from 'src/config';
import { LoginUserDto } from './dto/login-user.dto';
import { catchError } from 'rxjs';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller('auth')
export class AuthController {
    constructor(
        @Inject(NATS_SERVICE) private readonly natsClient: ClientProxy,
    ) { }

    @Post('login')
    login(@Body() loginUserDto: LoginUserDto) {
        return this.natsClient.send('auth.user.login', loginUserDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            );
    }

    @Post('register')
    register(@Body() registerUserDto: RegisterUserDto) {
        return this.natsClient.send('auth.user.register', registerUserDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            );
    }
}
