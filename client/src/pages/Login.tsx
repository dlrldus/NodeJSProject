import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/auth/login', {
                userId,
                password,
            });
            localStorage.setItem('accessToken', response.data.access_token);
            localStorage.setItem('userId', userId);
            navigate('/');
        } catch (error: any) {
            console.error('Login Error:', error);
            const message = error.response?.data?.message || '로그인 실패';
            alert(`로그인 실패: ${message}`);
        }
    };

    return (
        <div className="container">
            <div className="form-container" style={{ maxWidth: '400px' }}>
                <h2>로그인</h2>
                <p className="subtitle">
                    계정에 로그인하세요
                </p>

                <form onSubmit={handleLogin}>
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

                    <button type="submit" className="btn primary" style={{ marginTop: '1rem' }}>
                        로그인
                    </button>
                </form>

                <p className="switch-text">
                    계정이 없으신가요?
                    <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600, marginLeft: '0.25rem', textDecoration: 'none' }}>
                        회원가입
                    </Link>
                </p>
            </div>
        </div>
    );
}
