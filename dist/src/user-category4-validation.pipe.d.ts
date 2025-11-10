import { PipeTransform } from '@nestjs/common';
import { CreateUserCategory4Dto } from './create-user-category4.dto';
export declare class UserCategory4ValidationPipe implements PipeTransform {
    transform(value: CreateUserCategory4Dto): CreateUserCategory4Dto;
}
