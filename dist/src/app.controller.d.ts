import { AppService } from './app.service';
import { CreateUserCategory4Dto } from './create-user-category4.dto';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    register(body: CreateUserCategory4Dto): {
        message: string;
        data: CreateUserCategory4Dto;
    };
}
