import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  Res,
  HttpStatus,
  Patch,
} from '@nestjs/common';

import type {  Response } from 'express';
import { CreateTaskDto } from '../dto/create-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Task } from 'src/generated/prisma/client';
@Controller('tasks')
export class TasksController {
  constructor(private prismaService:PrismaService){}

  @Post()
  createTask(@Body() body: CreateTaskDto) {
   
  }

  @Get()
  findAll() {
  
  }

  @Get(':id')
  async findOne(@Res({passthrough:true}) res:Response,@Param("id") id:number) {
    id = Number(id)
    const result:Task  | null = await this.prismaService.task.findFirst({where:{id:id}})
    console.log(result)
   return result
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body()
    body: {
      title?: string;
      description?: string;
    },
    @Res({ passthrough: true }) res: Response,
  ) {
    id = Number(id);

  }
}