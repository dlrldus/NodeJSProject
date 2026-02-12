import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    // Link to User (who ordered)
    @ManyToOne(() => User, (user) => user.id)
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    userId: number; // Store ID for easy access

    // We should also link to Book, but for now let's store book details as snapshot
    // or link if Book entity exists. Assuming Book entity exists from previous context.
    // If not, we'll store minimal info. The prompt implies "Order table", let's include basic fields.

    @Column()
    bookId: number;

    @Column()
    bookTitle: string;

    @Column()
    quantity: number;

    @Column()
    totalPrice: number;

    @CreateDateColumn()
    orderDate: Date;

    @Column({ default: 'PENDING' })
    status: string;

    // Shipping Info
    @Column()
    receiverName: string;

    @Column()
    receiverPhone: string;

    @Column()
    shippingAddress: string;
}
