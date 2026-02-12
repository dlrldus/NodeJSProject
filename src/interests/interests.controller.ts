import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { InterestsService } from './interests.service';

@Controller('interests')
export class InterestsController {
    constructor(private readonly interestsService: InterestsService) { }

    @Post()
    toggle(@Body() data: { userId: number; bookId: number }) {
        return this.interestsService.toggle(data.userId, data.bookId);
    }

    @Get('user/:userId')
    findAllByUser(@Param('userId') userId: number) {
        return this.interestsService.findAllByUser(userId);
    }
}
