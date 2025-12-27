import { Entity,Column, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'Estudiante' })
export class Estudiante {
    @PrimaryGeneratedColumn()
    EstudianteId: number;

    @Column()
    Nombre: string;

    @Column()
    Apellidos: string;

    @Column({ type: 'date',default: () => 'CURRENT_DATE' })
    FechaRegistro: Date;

    @Column()
    UsuarioId: number;

    @Column()
    Celular: string;
}
