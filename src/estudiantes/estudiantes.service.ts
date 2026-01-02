import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { Repository } from 'typeorm';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';
import { retry } from 'rxjs';

@Injectable()
export class EstudiantesService {

  constructor(@InjectRepository(Estudiante) private estudianteRepository: Repository<Estudiante>){ 

  }
 
  create(createEstudianteDto: CreateEstudianteDto) {
    const estudiante = this.estudianteRepository.create(createEstudianteDto); // Crea una nueva instancia de Estudiante
    return this.estudianteRepository.save(estudiante); // Guarda la instancia en la base de datos
  }

  findAll() {
    return this.estudianteRepository.find(); // Devuelve todos los estudiantes    
  }

  findOne(id: number) {
    return this.estudianteRepository.findOne({ // Busca un estudiante por su ID
      where: { EstudianteId: id }
    });
  }

  update(id: number, updateEstudianteDto: UpdateEstudianteDto) {
    return `This action updates a #${id} estudiante`;
  }

  remove(id: number) {
    return `This action removes a #${id} estudiante`;
  } 
}
