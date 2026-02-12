import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Book {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    author: string;

    @Column()
    publisher: string;

    @Column({ default: false })
    isBestseller: boolean;

    @Column({ default: 'AVAILABLE' }) // AVAILABLE, RENTED, RESERVED
    status: string;

    @Column()
    imageUrl: string;

    @Column({ type: 'int', default: 0 })
    rentalPrice: number;

    @Column({ type: 'int', default: 0 })
    salePrice: number;
}
