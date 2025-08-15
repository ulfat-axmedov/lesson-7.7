import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './entities/course.entity'

@Injectable()
export class CoursesService {
  constructor(@InjectRepository(Course) private repo: Repository<Course>) {}

  create(data: Partial<Course>) {
    const course = this.repo.create(data);
    return this.repo.save(course);
  }

  findAll() {
    return this.repo.find({ relations: ['lessons'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['lessons'] });
  }

  update(id: number, data: Partial<Course>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
