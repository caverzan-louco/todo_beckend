// src/tasks/tasks.controller.ts
import { Controller, Get, Post, Body, Param, Put, Delete, HttpCode, HttpStatus, UseGuards, Query, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksEntity } from './entity/tasks.entity';
import { Roles } from '../auth/decorations/roles.decortator';
import { Role } from '../common/enums/role.enum';
import { RolesGuard } from '../auth/guards/role.guard';
import { GetUser } from '../auth/decorations/get-user.decorator';
import type { UserPayload } from '../auth/interfaces/user-payload.interfaces';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto'; // Importa o DTO de paginação

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(
    @Body() createTasksDto: CreateTaskDto,
    @GetUser() user: UserPayload,
  ): Promise<TasksEntity> {
    return await this.tasksService.create(createTasksDto, user.userId);
  }

  @Get()
  async findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<PaginationResponseDto<TasksEntity>> { // Usa o DTO como tipo de retorno
    return await this.tasksService.findAll({ page, limit });
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<TasksEntity> {
    return await this.tasksService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<TasksEntity> {
    return await this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  @Roles(Role.Admin)
  @UseGuards(RolesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return await this.tasksService.remove(id);
  }
}