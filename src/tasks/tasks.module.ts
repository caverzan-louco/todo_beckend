// src/products/products.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TasksEntity } from './entity/tasks.entity'; // Importar a entidade

@Module({
   imports: [TypeOrmModule.forFeature([TasksEntity])], // Registrar a entidade no módulo
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}
