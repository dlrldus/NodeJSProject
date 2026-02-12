import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './book.entity';

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Get()
    findAll(): Promise<Book[]> {
        return this.booksService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<Book | null> {
        return this.booksService.findOne(+id);
    }

    @Post()
    create(@Body() book: Book): Promise<Book> {
        return this.booksService.create(book);
    }
}
