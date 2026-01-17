import { IsEmail, IsString, IsStrongPassword } from "class-validator";


export class RegisterUserDto {
    @IsString()
    name: string;

    @IsString()
    lastname: string;
    
    @IsEmail()
    email: string;

    @IsStrongPassword()
    password: string;

    @IsString()
    numberPhone?: string;    
}