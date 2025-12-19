import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
    create(createProductDto: CreateProductDto) {
        return 'This action adds a new product';
    }

    findAll() {

        const products = [
            { id: 1, name: 'Producto 1', description: 'Descripción del producto 1', price: 100 },
            { id: 2, name: 'Producto 2', description: 'Descripción del producto 2', price: 200 },
            { id: 3, name: 'Producto 3', description: 'Descripción del producto 3', price: 300 },
        ];

        return {
            products,
        };
    }

    findOne(id: number) {
        return `This action returns a #${id} product`;
    }

    update(id: number, updateProductDto: UpdateProductDto) {
        return `This action updates a #${id} product`;
    }

    remove(id: number) {
        return `This action removes a #${id} product`;
    }
}
