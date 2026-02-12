import { Controller, Post, Body, UseInterceptors, UploadedFile, Param, Put, Get } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post('signup')
    async create(@Body() user: Partial<User>): Promise<User> {
        const newUser = await this.usersService.create(user);
        const { password, ...result } = newUser;
        return result as any;
    }

    @Get(':userId')
    async getUser(@Param('userId') userId: string): Promise<User> {
        const user = await this.usersService.findOne(userId);
        if (!user) {
            // Handle user not found, e.g., throw NotFoundException or return null
            throw new Error('User not found');
        }
        const { password, ...result } = user;
        return result as any;
    }

    @Post(':userId/profile-image')
    @UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, callback) => {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
                const ext = extname(file.originalname);
                callback(null, `profile-${uniqueSuffix}${ext}`);
            },
        }),
    }))
    async uploadProfileImage(@Param('userId') userId: string, @UploadedFile() file: Express.Multer.File) {
        const imageUrl = `http://localhost:3000/uploads/${file.filename}`;
        await this.usersService.updateProfileImage(userId, imageUrl);
        return { imageUrl };
    }
}
