import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Unique } from 'typeorm';

@Entity()
@Unique(['userId', 'bookId']) // Prevent duplicate likes
export class Interest {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    bookId: number;

    @CreateDateColumn()
    createdAt: Date;
}
