import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from '../lessons/entities/lesson.entity';
import { Course } from '../courses/entities/course.entity';
import { Teacher } from '../teachers/entities/teacher.entity';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson) private repo: Repository<Lesson>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRepository(Teacher) private teacherRepo: Repository<Teacher>,
  ) {}

  async create(data: { title: string; date: string; course: number; teacher: number }) {
    const course = await this.courseRepo.findOne({ where: { id: data.course } });
    const teacher = await this.teacherRepo.findOne({ where: { id: data.teacher } });

    if (!course) throw new Error('Course not found');
    if (!teacher) throw new Error('Teacher not found');

    const lesson = this.repo.create({
      title: data.title,
      date: data.date,
      course: course,
      teacher: teacher,
    } as Partial<Lesson>); 

    return this.repo.save(lesson);
  }

  findAll() {
    return this.repo.find({ relations: ['course', 'teacher'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['course', 'teacher'] });
  }

  update(id: number, data: Partial<Lesson>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
