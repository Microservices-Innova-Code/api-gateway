import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Response } from 'express';

@Catch(RpcException)
export class RpcExceptionFilter implements ExceptionFilter {

    catch(exception: RpcException, host: ArgumentsHost) {
        
        const context = host.switchToHttp();
        const response = context.getResponse<Response>();
        
        const rpcError = exception.getError();

        if (
            typeof rpcError === "object" &&
            "statusCode" in rpcError &&
            "message" in rpcError
        ) {
            const statusCode = rpcError.statusCode;
            const message = rpcError.message;

            return response.status(+statusCode!).json({
                statusCode,
                message
            })
        }

        console.log(rpcError);

        return response.status(500).json({
            statusCode: 500,
            message: 'Internal server error'
        })
    }
}
