import { Controller, Get, Post, Body, Patch, Param, Delete, Inject, UseGuards } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { NATS_SERVICE } from 'src/config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { AuthGuard } from 'src/auth/guards/auth.guard';

@UseGuards(AuthGuard)
@Controller('products')
export class ProductsController {
    constructor(
        @Inject(NATS_SERVICE) private readonly natsClient: ClientProxy,
    ) { }

    @Post()
    create(@Body() createProductDto: CreateProductDto) {
        return this.natsClient.send('products.create', createProductDto)
            .pipe(
                catchError(error => {
                    throw new RpcException(error);
                })
            );
    }

    @Get()
    findAll() {
        return this.natsClient.send('products.findAll', {});
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.natsClient.send('products.findOne', id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        return this.natsClient.send('products.update', { id, updateProductDto });
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
    }
}