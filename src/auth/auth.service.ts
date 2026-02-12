import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { VerificationService } from './verification.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private verificationService: VerificationService,
    ) { }

    async validateUser(userId: string, pass: string): Promise<any> {
        const user = await this.usersService.findOne(userId);
        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { userId: user.userId, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    async sendVerificationCode(phoneNumber: string): Promise<string> {
        return this.verificationService.sendVerificationCode(phoneNumber);
    }

    async verifyCode(phoneNumber: string, code: string): Promise<boolean> {
        return this.verificationService.verifyCode(phoneNumber, code);
    }

    async sendEmailVerification(email: string): Promise<string> {
        return this.verificationService.sendEmailVerification(email);
    }

    async verifyEmail(email: string, code: string): Promise<boolean> {
        return this.verificationService.verifyEmail(email, code);
    }
}
