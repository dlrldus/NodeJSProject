import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Interest } from './entities/interest.entity';

@Injectable()
export class InterestsService {
    constructor(
        @InjectRepository(Interest)
        private interestRepository: Repository<Interest>,
    ) { }

    async toggle(userId: number, bookId: number): Promise<{ status: string }> {
        const existing = await this.interestRepository.findOne({ where: { userId, bookId } });

        if (existing) {
            await this.interestRepository.remove(existing);
            return { status: 'removed' };
        } else {
            const interest = this.interestRepository.create({ userId, bookId });
            await this.interestRepository.save(interest);
            return { status: 'added' };
        }
    }

    async findAllByUser(userId: number): Promise<Interest[]> {
        return this.interestRepository.find({ where: { userId } });
    }
}
