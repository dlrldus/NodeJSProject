import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async findOne(userId: string): Promise<User | null> {
        const user = await this.usersRepository.findOne({ where: { userId } });
        console.log(`Finding user: ${userId}, Found: ${!!user}`);
        return user;
    }

    async create(user: Partial<User>): Promise<User> {
        if (!user.password) {
            throw new Error('Password is required');
        }
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(user.password, salt);

        // Create entity instance
        const newUser = this.usersRepository.create({
            userId: user.userId,
            password: hashedPassword,
            email: user.email,
            phoneNumber: user.phoneNumber,
            nickname: user.nickname,
            address: user.address,
            detailAddress: user.detailAddress,
            zipCode: user.zipCode,
            isActive: user.isActive ?? true,
        });

        try {
            return await this.usersRepository.save(newUser);
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062) {
                throw new ConflictException('UserId already exists');
            }
            throw error;
        }
    }

    async updateProfileImage(userId: string, imageUrl: string): Promise<void> {
        await this.usersRepository.update({ userId }, { profileImage: imageUrl });
    }
}
