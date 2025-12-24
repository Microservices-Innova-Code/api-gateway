import { Controller, Get, Post, Body, Patch, Param, Delete, Inject } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { NATS_SERVICE } from 'src/config';
import { ClientProxy } from '@nestjs/microservices';

@Controller('products')
export class ProductsController {
    constructor(
        @Inject(NATS_SERVICE) private readonly natsClient: ClientProxy,
    ) { }

    @Post()
    create(@Body() createProductDto: CreateProductDto) {
        return this.natsClient.send('products.create', createProductDto);
    }

    @Get()
    findAll() {
        return this.natsClient.send('products.findAll', {});
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
        return this.natsClient.send('products.update', { id, updateProductDto });
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
    }
}