import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { CreateUserCategory4Dto } from './create-user-category4.dto';

@Injectable()
export class UserCategory4ValidationPipe implements PipeTransform {
  transform(value:CreateUserCategory4Dto) {
    const { name, password, date, socialMediaLink } = value;

  
    if (!name || /\d/.test(name)) {
      throw new BadRequestException('Name must not contain numbers.');
    }


    if (!password) {
      throw new BadRequestException('Password is required.');
    }
    if (!/[@#$&]/.test(password)) {
      throw new BadRequestException(
        'Password must contain at least one special character (@, #, $, &).',
      );
    }

  
    const parsedDate = new Date(date);
    if (!date || isNaN(parsedDate.getTime())) {
      throw new BadRequestException('Invalid date format.');
    }

    const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([/?].*)?$/i;
    if (!socialMediaLink || !urlPattern.test(socialMediaLink)) {
      throw new BadRequestException('Invalid social media link format.');
    }


    return value;
  }
}
