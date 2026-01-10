import { IsInt, IsNumber, IsString } from "class-validator";


export class CreateOrderItemDto {
    @IsString()
    productId: string;

    @IsString()
    productName: string;

    @IsInt()
    quantity: number;

    @IsNumber()
    productPriceSale: number;

    @IsNumber()
    subTotal: number;
}