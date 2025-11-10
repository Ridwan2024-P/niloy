import { Controller, Post, Body } from '@nestjs/common';

export class CreateUserCategory4Dto {
  name: string;
  password: string;
  date: string;
  socialMediaLink: string;
}
  