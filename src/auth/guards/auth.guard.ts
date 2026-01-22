
import {
    CanActivate,
    ExecutionContext,
    Inject,
    Injectable,
    Logger,
    UnauthorizedException,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { Request } from 'express';
import { firstValueFrom } from 'rxjs';
import { NATS_SERVICE } from 'src/config';

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(
        @Inject(NATS_SERVICE) private readonly natsClient: ClientProxy,
    ) {}

    async canActivate(context: ExecutionContext){

        const logger = new Logger('AuthGuard');

        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            logger.warn('No token found in request headers');
            throw new UnauthorizedException('No token provided');
        }

        try {
        
            const response = await firstValueFrom(
                this.natsClient.send('auth.user.verify', token)
            )

            logger.log(response)

        } catch (error) {
            throw new RpcException(error);
        }


        return true;
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}
