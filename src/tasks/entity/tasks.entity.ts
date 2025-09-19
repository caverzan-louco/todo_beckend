// src/task/entities/task.entity.ts
import { UserEntity } from 'src/users/entity/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';

@Entity({ name: 'task' }) // Mapeia para uma tabela chamada 'task'
export class TasksEntity {
  @PrimaryGeneratedColumn() // Define como chave primária com auto-incremento
  id: number;

  @Column({ length: 100 }) // Define uma coluna do tipo string (varchar)
  title: string;

  @Column({ length: 100 }) // Define uma coluna do tipo string (varchar)
  description: string;

  @Column({ type: 'enum', enum: ['PENDING', 'DONE'], default: 'PENDING' }) // Define uma coluna do tipo string (varchar)
  status: 'PENDING' | 'DONE';

  @CreateDateColumn({ name: 'created_at' }) // Coluna que armazena a data de criação
  createdAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.task)
  user:UserEntity;
}