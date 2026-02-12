import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { BoardsService } from './boards.service';

@Controller('boards')
export class BoardsController {
    constructor(private readonly boardsService: BoardsService) { }

    @Get()
    findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ) {
        return this.boardsService.findAll(Number(page), Number(limit));
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.boardsService.findOne(Number(id));
    }

    @Post()
    create(@Body() body: { title: string; content: string; author: string }) {
        return this.boardsService.create(body.title, body.content, body.author);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() body: { title: string; content: string },
    ) {
        return this.boardsService.update(Number(id), body.title, body.content);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.boardsService.remove(Number(id));
    }
}
