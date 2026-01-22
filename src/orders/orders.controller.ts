import { Controller, Get, Post, Body, Param, Inject, UseGuards } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { NATS_SERVICE } from 'src/config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@UseGuards(AuthGuard)
@Controller('orders')
export class OrdersController {
    constructor(
        @Inject(NATS_SERVICE) private readonly natsClient: ClientProxy,
    ) { }

    @Post()
    create(@Body() createOrderDto: CreateOrderDto) {
        return this.natsClient.send('orders.create', createOrderDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            )
    }

    @Get()
    findAll() {
        return this.natsClient.send('orders.findAll', {})
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            )
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.natsClient.send('orders.findOne', { id })
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            )
    }
}
