import { Controller, Get, Post, Body, Inject, UseGuards } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { NATS_SERVICE } from 'src/config';
import { LoginUserDto } from './dto/login-user.dto';
import { catchError } from 'rxjs';
import { RegisterUserDto } from './dto/register-user.dto';
import { AuthGuard } from './guards/auth.guard';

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
    @UseGuards(AuthGuard)
    register(@Body() registerUserDto: RegisterUserDto) {
        return this.natsClient.send('auth.user.register', registerUserDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            );
    }

    @Get('verify-token')
    verifyToken(@Body() registerUserDto: RegisterUserDto) {
        return this.natsClient.send('auth.user.verify', registerUserDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            );
    }
}
