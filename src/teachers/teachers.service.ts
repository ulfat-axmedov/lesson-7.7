import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from '../teachers/entities/teacher.entity';

@Injectable()
export class TeachersService {
  constructor(@InjectRepository(Teacher) private repo: Repository<Teacher>) {}

  create(data: Partial<Teacher>) {
    const teacher = this.repo.create(data);
    return this.repo.save(teacher);
  }

  findAll() {
    return this.repo.find({ relations: ['lessons'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['lessons'] });
  }

  update(id: number, data: Partial<Teacher>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
