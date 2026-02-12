import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Board } from './board.entity';

@Injectable()
export class BoardsService implements OnModuleInit {
    constructor(
        @InjectRepository(Board)
        private boardsRepository: Repository<Board>,
    ) { }

    async onModuleInit() {
        await this.generateTestData();
    }

    private async generateTestData() {
        const count = await this.boardsRepository.count();
        if (count > 0) return; // DB에 데이터가 있으면 생성하지 않음

        const boards: Board[] = [];
        for (let i = 1; i <= 20; i++) {
            const board = this.boardsRepository.create({
                title: `게시글 제목 ${i}`,
                content: `게시글 내용입니다. 번호: ${i}`,
                author: `user${i}`,
            });
            boards.push(board);
        }
        await this.boardsRepository.save(boards);
        console.log('Test data generated for boards');
    }

    async findAll(page: number = 1, limit: number = 10): Promise<{ data: Board[]; total: number }> {
        const [data, total] = await this.boardsRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: {
                id: 'DESC', // 최신글 순서
            },
        });

        return { data, total };
    }

    async findOne(id: number): Promise<Board> {
        const board = await this.boardsRepository.findOneBy({ id });
        if (!board) {
            throw new Error(`Board with id ${id} not found`);
        }
        return board;
    }

    async create(title: string, content: string, author: string): Promise<Board> {
        const board = this.boardsRepository.create({ title, content, author });
        return this.boardsRepository.save(board);
    }

    async update(id: number, title: string, content: string): Promise<void> {
        await this.boardsRepository.update(id, { title, content });
    }

    async remove(id: number): Promise<void> {
        await this.boardsRepository.delete(id);
    }
}
