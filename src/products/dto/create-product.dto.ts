import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {

    @IsString({ message: 'Nombre debe ser un texto' })
    name: string;
    
    @IsString({ message: 'La descripcion debe ser un texto' })
    description: string;

    @IsOptional()
    @IsString({ message: 'El slug debe ser un texto' })
    slug?: string;
    
    @IsNumber({}, { message: 'Precio debe ser un número' })
    priceSale: number;
    
    @IsNumber({}, { message: 'Precio debe ser un número' })
    pricePurchase: number;

    @IsNumber({}, { message: 'Stock debe ser un número' })
    stock: number;
}
