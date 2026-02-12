import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import DaumPostcodeEmbed from 'react-daum-postcode';

export default function Signup() {
    const navigate = useNavigate();

    // Form States
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [nickname, setNickname] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [detailAddress, setDetailAddress] = useState('');
    const [zipCode, setZipCode] = useState('');

    // Verification States
    const [verificationCode, setVerificationCode] = useState('');
    const [isSmsSent, setIsSmsSent] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    // Email Verification States
    const [emailCode, setEmailCode] = useState('');
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [isEmailVerified, setIsEmailVerified] = useState(false);

    // Address Modal State
    const [isPostcodeOpen, setIsPostcodeOpen] = useState(false);

    const handleSendVerification = async () => {
        if (!phoneNumber) {
            alert('휴대폰 번호를 입력해주세요.');
            return;
        }
        try {
            await axios.post('http://localhost:3000/auth/send-verification', { phoneNumber });
            setIsSmsSent(true);
            alert('인증번호가 발송되었습니다. (콘솔 확인)');
        } catch (error) {
            alert('인증번호 발송 실패');
        }
    };

    const handleVerifyCode = async () => {
        try {
            const response = await axios.post('http://localhost:3000/auth/verify-code', {
                phoneNumber,
                code: verificationCode
            });
            if (response.data.verified) {
                setIsVerified(true);
                alert('인증되었습니다.');
            }
        } catch (error) {
            alert('인증번호가 올바르지 않습니다.');
        }
    };

    const handleSendEmailVerification = async () => {
        if (!email) {
            alert('이메일을 입력해주세요.');
            return;
        }
        try {
            await axios.post('http://localhost:3000/auth/send-email-verification', { email });
            setIsEmailSent(true);
            alert('인증 메일이 발송되었습니다.');
        } catch (error) {
            console.error(error);
            alert('메일 발송 실패');
        }
    };

    const handleVerifyEmail = async () => {
        try {
            const response = await axios.post('http://localhost:3000/auth/verify-email', {
                email,
                code: emailCode
            });
            if (response.data.verified) {
                setIsEmailVerified(true);
                alert('이메일 인증이 완료되었습니다.');
            }
        } catch (error) {
            alert('인증번호가 올바르지 않습니다.');
        }
    };

    const handleAddressComplete = (data: any) => {
        setAddress(data.address);
        setZipCode(data.zonecode);
        setIsPostcodeOpen(false);
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        // Require at least one verification? Or both?
        // Let's require BOTH for now based on typical strict flows, or just check what is verified.
        // User asked to add email verification while keeping phone verification.
        if (!isVerified) {
            alert('휴대폰 인증을 완료해주세요.');
            return;
        }
        if (!isEmailVerified) {
            alert('이메일 인증을 완료해주세요.');
            return;
        }

        try {
            await axios.post('http://localhost:3000/users/signup', {
                userId,
                password,
                nickname,
                email,
                phoneNumber,
                address,
                detailAddress,
                zipCode
            });
            alert('회원가입 성공! 로그인해주세요.');
            navigate('/login');
        } catch (error: any) {
            console.error('Signup Error:', error);
            const message = error.response?.data?.message || '회원가입 실패';
            alert(`회원가입 실패: ${message}`);
        }
    };

    return (
        <div className="container">
            <div className="form-container" style={{ maxWidth: '700px', minWidth: '700px' }}>
                <h2>회원가입</h2>
                <p className="subtitle">
                    더 많은 혜택을 누리세요
                </p>

                <form onSubmit={handleSignup}>
                    <div className="input-group">
                        <label>아이디</label>
                        <input
                            type="text"
                            required
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="아이디"
                        />
                    </div>
                    <div className="input-group">
                        <label>비밀번호</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="비밀번호"
                        />
                    </div>

                    <div className="input-group">
                        <label>닉네임</label>
                        <input
                            type="text"
                            required
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            placeholder="닉네임"
                        />
                    </div>

                    <div className="input-group">
                        <label>이메일</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@email.com"
                                disabled={isEmailSent}
                            />
                            <button
                                type="button"
                                onClick={handleSendEmailVerification}
                                className="btn secondary"
                                disabled={isEmailVerified || isEmailSent}
                                style={{ width: '100px' }}
                            >
                                {isEmailSent ? '발송됨' : '인증발송'}
                            </button>
                        </div>
                    </div>

                    {isEmailSent && !isEmailVerified && (
                        <div className="input-group">
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={emailCode}
                                    onChange={(e) => setEmailCode(e.target.value)}
                                    placeholder="이메일 인증번호"
                                />
                                <button
                                    type="button"
                                    onClick={handleVerifyEmail}
                                    className="btn primary"
                                    style={{ width: '80px' }}
                                >
                                    확인
                                </button>
                            </div>
                        </div>
                    )}
                    {isEmailVerified && <p style={{ color: 'green', fontSize: '0.9rem', marginBottom: '1rem' }}>✅ 이메일 인증되었습니다.</p>}

                    <div className="input-group">
                        <label>주소</label>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <input
                                type="text"
                                readOnly
                                value={zipCode}
                                placeholder="우편번호"
                                style={{ width: '150px' }}
                            />
                            <button
                                type="button"
                                onClick={() => setIsPostcodeOpen(true)}
                                className="btn secondary"
                                style={{ width: 'auto', padding: '0.5rem 1rem' }}
                            >
                                주소 검색
                            </button>
                        </div>
                        <input
                            type="text"
                            readOnly
                            value={address}
                            placeholder="기본 주소"
                            style={{ marginBottom: '0.5rem' }}
                        />
                        <input
                            type="text"
                            value={detailAddress}
                            onChange={(e) => setDetailAddress(e.target.value)}
                            placeholder="상세 주소 입력"
                        />
                    </div>

                    {/* Daum Postcode Modal */}
                    {isPostcodeOpen && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.5)', zIndex: 1000,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', position: 'relative', width: '500px', height: '600px' }}>
                                <button
                                    onClick={() => setIsPostcodeOpen(false)}
                                    style={{ position: 'absolute', right: '10px', top: '10px', background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', zIndex: 1001 }}
                                >✕</button>
                                <DaumPostcodeEmbed onComplete={handleAddressComplete} style={{ width: '100%', height: '100%' }} />
                            </div>
                        </div>
                    )}

                    <div className="input-group">
                        <label>휴대폰 번호</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="01012345678"
                                disabled={isSmsSent}
                                style={{ padding: '0.5rem 1rem' }}
                            />
                            <button
                                type="button"
                                onClick={handleSendVerification}
                                className="btn secondary"
                                disabled={isSmsSent || isVerified}
                                style={{ width: '100px' }}
                            >
                                {isSmsSent ? '발송됨' : '인증발송'}
                            </button>
                        </div>
                    </div>

                    {isSmsSent && !isVerified && (
                        <div className="input-group">
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value)}
                                    placeholder="인증번호 입력"
                                />
                                <button
                                    type="button"
                                    onClick={handleVerifyCode}
                                    className="btn primary"
                                    style={{ width: '80px' }}
                                >
                                    확인
                                </button>
                            </div>
                        </div>
                    )}
                    {isVerified && <p style={{ color: 'green', fontSize: '0.9rem' }}>✅ 인증되었습니다.</p>}

                    <button type="submit" className="btn primary" style={{ marginTop: '1rem' }}>
                        회원가입
                    </button>
                </form>

                <p className="switch-text">
                    이미 계정이 있으신가요?
                    <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, marginLeft: '0.25rem', textDecoration: 'none' }}>
                        로그인
                    </Link>
                </p>
            </div>
        </div>
    );
}
