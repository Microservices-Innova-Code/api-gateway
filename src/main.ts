import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { RpcExceptionFilter } from './common/exceptions/rpc-exception.filter';

async function bootstrap() {

    const logger = new Logger('API Gateway');

    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');

    app.useGlobalFilters(
        new RpcExceptionFilter()
    );

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
            forbidNonWhitelisted: true,
        })
    );

    await app.listen(process.env.PORT ?? 3000);

    logger.log(`API Gateway is running on port ${process.env.PORT ?? 3000}`);

}
bootstrap();
