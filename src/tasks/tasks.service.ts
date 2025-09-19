// Caminho do Arquivo: src/tasks/tasks.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TasksEntity } from './entity/tasks.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationResponseDto } from '../common/dto/pagination-response.dto';

interface FindAllOptions {
  page: number;
  limit: number;
}

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TasksEntity)
    private readonly taskRepository: Repository<TasksEntity>,
  ) {}

  async create(createtaskDto: CreateTaskDto, userId: number): Promise<TasksEntity> {
    const newtask = this.taskRepository.create({
      ...createtaskDto,
      user: { id: userId },
    });
    return await this.taskRepository.save(newtask);
  }

  async findAll(options: FindAllOptions): Promise<PaginationResponseDto<TasksEntity>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await this.taskRepository.findAndCount({
      skip,
      take: limit,
      // CORREÇÃO APLICADA AQUI: Garante que a entidade 'user' seja carregada
      relations: ['user'],
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<TasksEntity> {
    const task = await this.taskRepository.findOne({
      where: { id },
      // CORREÇÃO APLICADA AQUI: Garante que a entidade 'user' seja carregada
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException(`Produto com ID #${id} não encontrado.`);
    }
    return task;
  }

  async update(id: number, updatetaskDto: UpdateTaskDto): Promise<TasksEntity> {
    const task = await this.taskRepository.preload({
      id,
      ...updatetaskDto,
    });
    if (!task) {
      throw new NotFoundException(`Produto com ID #${id} não encontrado para atualizar.`);
    }
    return await this.taskRepository.save(task);
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    await this.taskRepository.remove(task);
  }
}