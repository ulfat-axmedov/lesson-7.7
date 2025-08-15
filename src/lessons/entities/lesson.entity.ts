import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Course } from '../../courses/entities/course.entity';
import { Teacher } from '../../teachers/entities/teacher.entity';

@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => Course, course => course.lessons, { onDelete: 'CASCADE' })
  course: Course;

  @ManyToOne(() => Teacher, teacher => teacher.lessons, { onDelete: 'SET NULL' })
  teacher: Teacher;
}
