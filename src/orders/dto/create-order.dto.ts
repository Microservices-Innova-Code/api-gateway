import { ArrayMinSize, IsArray, IsNumber, IsOptional, IsString, ValidateNested } from "class-validator";
import { CreateOrderItemDto } from "./create-order-item.dto";
import { Type } from "class-transformer";

export class CreateOrderDto {

    @IsString()
    userId: string;

    @IsString()
    clientName: string;

    @IsString()
    clientLastname: string;

    @IsNumber()
    total: number;

    @IsArray()
    @ArrayMinSize(1)
    @IsOptional()
    @Type(() => CreateOrderItemDto)
    @ValidateNested({ each: true })
    orderItems?: CreateOrderItemDto[];
}
