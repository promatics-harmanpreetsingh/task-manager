import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Res,
  HttpStatus,
  Patch,
} from '@nestjs/common';

import type { Response } from 'express';
import { CreateTaskDto } from 'src/dto/create-task.dto';

interface Task {
  id?: number;
  title: string;
  description?: string;
  completed?: boolean;
}

@Controller('tasks')
export class TasksController {
  tasks: Task[] = [
    {
      id: 1,
      title: 'Learn NestJS',
      description: 'Finish CRUD project',
    },
    {
      id: 2,
      title: 'Go to gym',
    },
    {
      id: 3,
      title: 'cook food',
      description: 'cook food at 8pm',
    },
  ];

  @Post()
  createTask(@Body() body: CreateTaskDto) {
    console.log(body);

    this.tasks.push(body);

    return 'task has been added';
  }

  @Get()
  findAll(): Task[] {
    return this.tasks;
  }

  @Get(':id')
  findOne(@Res({ passthrough: true }) res: Response, @Param('id') id: number) {
    id = Number(id);
    const task = this.tasks.filter((task) => task.id === id);

    if (!task.length) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: 'no task found',
      });
    }

    return task[0];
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

    const task = this.tasks.filter((task) => task.id === id);

    if (!task.length) {
      return res.status(HttpStatus.NOT_FOUND).json({
        message: 'no task found',
      });
    }

    task[0].title = body.title ?? task[0].title;

    task[0].description = body.description ?? task[0].description;

    return 
  }
}
