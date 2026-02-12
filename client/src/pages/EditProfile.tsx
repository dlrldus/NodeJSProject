import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EditProfile() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [nickname, setNickname] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement actual update logic
        if (password !== confirmPassword) {
            alert('비밀번호가 일치하지 않습니다.');
            return;
        }
        alert('회원정보가 수정되었습니다. (Mock)');
        navigate('/mypage');
    };

    return (
        <div style={{
            maxWidth: '600px',
            margin: '4rem auto',
            padding: '2rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#4A3B32' }}>회원정보 수정</h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="form-group">
                    <label>새 비밀번호</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="변경할 비밀번호를 입력하세요"
                        className="input-field"
                    />
                </div>

                <div className="form-group">
                    <label>비밀번호 확인</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="비밀번호를 다시 입력하세요"
                        className="input-field"
                    />
                </div>

                <div className="form-group">
                    <label>닉네임 변경</label>
                    <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="새로운 닉네임을 입력하세요"
                        className="input-field"
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button type="button" onClick={() => navigate('/mypage')} className="btn secondary" style={{ flex: 1 }}>
                        취소
                    </button>
                    <button type="submit" className="btn primary" style={{ flex: 1 }}>
                        저장하기
                    </button>
                </div>
            </form>
        </div>
    );
}
