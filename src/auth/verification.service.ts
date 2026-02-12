import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class VerificationService {
    private codes = new Map<string, string>();
    private emailCodes = new Map<string, string>();

    private transporter: nodemailer.Transporter;

    constructor() {
        // Initialize Nodemailer with Naver SMTP
        this.transporter = nodemailer.createTransport({
            host: 'smtp.naver.com',
            port: 465, // Try SSL port
            secure: true, // true for 465
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    async sendVerificationCode(phoneNumber: string): Promise<string> {
        // Generate a random 6-digit code
        const code = Math.floor(100000 + Math.random() * 900000).toString();

        // Save the code (in memory for now)
        this.codes.set(phoneNumber, code);

        // Mock sending SMS by printing to console
        console.log(`[Mock SMS] Verification code for ${phoneNumber}: ${code}`);

        return code;
    }

    async verifyCode(phoneNumber: string, code: string): Promise<boolean> {
        const savedCode = this.codes.get(phoneNumber);
        if (savedCode && savedCode === code) {
            this.codes.delete(phoneNumber); // Verify once
            return true;
        }
        return false;
    }

    async sendEmailVerification(email: string): Promise<string> {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        this.emailCodes.set(email, code);

        const mailOptions = {
            from: process.env.EMAIL_USER, // Sender address (must match auth user)
            to: email,
            subject: '중헌책 회원가입 인증번호',
            text: `인증번호는 ${code} 입니다.`,
            html: `<p>인증번호는 <b>${code}</b> 입니다.</p>`,
        };

        try {
            await this.transporter.sendMail(mailOptions);
            console.log(`[Email] Verification code sent to ${email}: ${code}`);
            return code;
        } catch (error) {
            console.error('Email send failed:', error);
            throw new Error('이메일 전송에 실패했습니다.');
        }
    }

    async verifyEmail(email: string, code: string): Promise<boolean> {
        const savedCode = this.emailCodes.get(email);
        if (savedCode && savedCode === code) {
            this.emailCodes.delete(email);
            return true;
        }
        return false;
    }
}
