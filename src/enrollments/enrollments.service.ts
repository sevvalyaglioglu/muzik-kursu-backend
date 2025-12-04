import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { Enrollment } from './entities/enrollment.entity';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private enrollmentRepository: Repository<Enrollment>,
  ) {}

  async create(createEnrollmentDto: CreateEnrollmentDto) {
    const newEnrollment = this.enrollmentRepository.create({
      student: { id: createEnrollmentDto.studentId },
      course: { id: createEnrollmentDto.courseId },
      status: 'ACTIVE',
    });
    return await this.enrollmentRepository.save(newEnrollment);
  }

  findAll() {
    // Kayıtları getirirken hem öğrenciyi hem kursu göster
    return this.enrollmentRepository.find({
      relations: ['student', 'course'],
    });
  }
}
