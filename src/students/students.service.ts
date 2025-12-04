import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  async create(createStudentDto: CreateStudentDto) {
    // DTO'dan gelen parentId'yi kullanarak ilişkiyi kuruyoruz
    const newStudent = this.studentRepository.create({
      ...createStudentDto,
      parent: { id: createStudentDto.parentId }, // İlişki burada kuruluyor
    });
    return await this.studentRepository.save(newStudent);
  }

  findAll() {
    // İlişkili olduğu veliyi (parent) de getirir
    return this.studentRepository.find({
      relations: ['parent', 'enrollments', 'enrollments.course'],
    });
  }

  findOne(id: number) {
    return this.studentRepository.findOne({
      where: { id },
      relations: ['parent', 'enrollments'],
    });
  }
}
