import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function MyPage() {
    const navigate = useNavigate();
    const [userId, setUserId] = useState('');
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [nickname, setNickname] = useState('');

    useEffect(() => {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            setUserId(storedUserId);

            // Fetch user info
            axios.get(`http://localhost:3000/users/${storedUserId}`)
                .then((response: any) => {
                    const data = response.data;
                    console.log('Fetched user data:', data); // Debug log
                    if (data.profileImage) {
                        setProfileImage(data.profileImage);
                    }
                    if (data.nickname) {
                        setNickname(data.nickname);
                    }
                })
                .catch((error: any) => {
                    console.error('Failed to fetch user info:', error);
                });

        } else {
            // If no user is logged in, redirect to login
            // navigate('/login'); // Optional: enforce login
            setUserId('게스트');
        }
    }, [navigate]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            // Assuming axios is imported, if not I need to check imports
            const response = await fetch(`http://localhost:3000/users/${userId}/profile-image`, {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                const data = await response.json();
                setProfileImage(data.imageUrl);
                alert('프로필 이미지가 변경되었습니다.');
            } else {
                alert('이미지 업로드 실패');
            }
        } catch (error) {
            console.error('Upload Error:', error);
            alert('이미지 업로드 중 오류가 발생했습니다.');
        }
    };

    return (
        <div style={{
            maxWidth: '1000px',
            margin: '4rem auto',
            padding: '0 2rem',
        }}>
            <h1 style={{ fontSize: '2rem', color: '#4A3B32', marginBottom: '2rem', textAlign: 'center' }}>마이페이지</h1>

            <div style={{
                display: 'flex',
                gap: '3rem',
                backgroundColor: 'white',
                padding: '3rem',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                flexWrap: 'wrap', // Responsive
                justifyContent: 'center'
            }}>
                {/* Left Side: Profile Image */}
                <div style={{
                    flex: '0 0 250px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1.5rem'
                }}>
                    <div style={{
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '4px solid #f0f0f0',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}>
                        <img
                            src={profileImage || `https://ui-avatars.com/api/?name=${userId}&background=random&color=fff&size=200`}
                            alt="프로필 이미지"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                                e.currentTarget.src = `https://ui-avatars.com/api/?name=${userId}&background=random&color=fff&size=200`;
                            }}
                        />
                    </div>
                    <input
                        type="file"
                        id="profile-upload"
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                    <button
                        className="btn secondary"
                        style={{ width: '100%', fontSize: '0.9rem' }}
                        onClick={() => document.getElementById('profile-upload')?.click()}
                    >
                        사진 변경
                    </button>
                </div>

                {/* Right Side: User Info & Actions */}
                <div style={{
                    flex: '1',
                    minWidth: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem'
                }}>
                    {/* User Info Section */}
                    <div style={{ borderBottom: '1px solid #eee', paddingBottom: '2rem' }}>
                        <h2 style={{ margin: '0 0 1rem 0', color: '#333' }}>
                            <span style={{ color: '#E6B17E' }}>{nickname || userId}</span> 님, 안녕하세요!
                        </h2>
                        <p style={{ color: '#666', lineHeight: '1.6' }}>
                            중헌책과 함께 독서의 즐거움을 누려보세요.<br />
                            회원님의 등급은 <strong style={{ color: '#4A3B32' }}>일반 회원</strong> 입니다.
                        </p>
                    </div>

                    {/* Quick Stats or Info */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                        gap: '1rem'
                    }}>
                        <div style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.9rem', color: '#888' }}>대여 중</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4A3B32' }}>0</div>
                        </div>
                        <div style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.9rem', color: '#888' }}>관심 도서</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4A3B32' }}>0</div>
                        </div>
                        <div style={{ backgroundColor: '#f9f9f9', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                            <div style={{ fontSize: '0.9rem', color: '#888' }}>포인트</div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4A3B32' }}>0 P</div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button
                            onClick={() => navigate('/my-orders')}
                            className="btn primary"
                            style={{ flex: '1 1 100%', padding: '1rem', backgroundColor: '#4A3B32', borderColor: '#4A3B32' }}
                        >
                            주문 내역 보기
                        </button>
                        <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                            <button
                                onClick={() => navigate('/edit-profile')}
                                className="btn primary"
                                style={{ flex: 1, padding: '1rem' }}
                            >
                                회원정보 수정
                            </button>
                            <button type="button" className="btn secondary" style={{ flex: 1 }}>
                                로그아웃
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
