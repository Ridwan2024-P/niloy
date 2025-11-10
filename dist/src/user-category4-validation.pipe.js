"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserCategory4ValidationPipe = void 0;
const common_1 = require("@nestjs/common");
let UserCategory4ValidationPipe = class UserCategory4ValidationPipe {
    transform(value) {
        const { name, password, date, socialMediaLink } = value;
        if (!name || /\d/.test(name)) {
            throw new common_1.BadRequestException('Name must not contain numbers.');
        }
        if (!password) {
            throw new common_1.BadRequestException('Password is required.');
        }
        if (!/[@#$&]/.test(password)) {
            throw new common_1.BadRequestException('Password must contain at least one special character (@, #, $, &).');
        }
        const parsedDate = new Date(date);
        if (!date || isNaN(parsedDate.getTime())) {
            throw new common_1.BadRequestException('Invalid date format.');
        }
        const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([/?].*)?$/i;
        if (!socialMediaLink || !urlPattern.test(socialMediaLink)) {
            throw new common_1.BadRequestException('Invalid social media link format.');
        }
        return value;
    }
};
exports.UserCategory4ValidationPipe = UserCategory4ValidationPipe;
exports.UserCategory4ValidationPipe = UserCategory4ValidationPipe = __decorate([
    (0, common_1.Injectable)()
], UserCategory4ValidationPipe);
//# sourceMappingURL=user-category4-validation.pipe.js.map