import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() body: any) {
        console.log(`Login attempt for: ${body.userId}`);
        const user = await this.authService.validateUser(body.userId, body.password);
        console.log(`User validation result: ${!!user}`);
        if (!user) {
            throw new UnauthorizedException();
        }
        return this.authService.login(user);
    }

    @Post('send-verification')
    async sendVerification(@Body() body: { phoneNumber: string }) {
        await this.authService.sendVerificationCode(body.phoneNumber);
        return { message: '인증번호가 발송되었습니다.' }; // Mock: Console log check
    }

    @Post('verify-code')
    async verifyCode(@Body() body: { phoneNumber: string, code: string }) {
        const isValid = await this.authService.verifyCode(body.phoneNumber, body.code);
        if (!isValid) {
            throw new UnauthorizedException('인증번호가 올바르지 않습니다.');
        }
        return { message: '인증되었습니다.', verified: true };
    }

    @Post('send-email-verification')
    async sendEmailVerification(@Body() body: { email: string }) {
        await this.authService.sendEmailVerification(body.email);
        return { message: '인증번호가 발송되었습니다.' };
    }

    @Post('verify-email')
    async verifyEmail(@Body() body: { email: string, code: string }) {
        const isValid = await this.authService.verifyEmail(body.email, body.code);
        if (!isValid) {
            throw new UnauthorizedException('인증번호가 올바르지 않습니다.');
        }
        return { message: '인증되었습니다.', verified: true };
    }
}
