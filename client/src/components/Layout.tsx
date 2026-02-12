import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet } from 'react-router-dom';
import '../App.css';

export default function Layout() {
    const navigate = useNavigate();
    const [userId, setUserId] = useState<string | null>(null);
    const [fontSize, setFontSize] = useState(16);
    const [language, setLanguage] = useState<'KO' | 'EN'>('KO');

    // JWT Decoding Function (Shared logic)
    const parseJwt = (token: string) => {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return null;
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        let savedUserId = localStorage.getItem('userId');

        if (token) {
            const decoded = parseJwt(token);
            const currentTime = Date.now() / 1000;

            if (decoded && decoded.exp && decoded.exp < currentTime) {
                // Token has expired
                console.log("Token expired, logging out.");
                localStorage.removeItem('accessToken');
                localStorage.removeItem('userId');
                localStorage.removeItem('username');
                setUserId(null);
                savedUserId = null; // Ensure local variable is updated for the logic below
                navigate('/');
            } else {
                // Token is valid
                if (!savedUserId && decoded && decoded.userId) { // Check for userId in payload
                    savedUserId = decoded.userId;
                    localStorage.setItem('userId', savedUserId as string);
                }
            }
        }
        setUserId(savedUserId);
    }, []);

    // Effect to update root font size
    useEffect(() => {
        document.documentElement.style.fontSize = `${fontSize}px`;
    }, [fontSize]);

    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('username'); // cleanup old key
        setUserId(null);
        navigate('/');
    };

    const handleZoomIn = () => setFontSize(prev => Math.min(prev + 1, 24));
    const handleZoomOut = () => setFontSize(prev => Math.max(prev - 1, 12));

    const translations = {
        KO: {
            fontSize: '글자크기',
            login: '로그인',
            signup: '회원가입',
            logout: '로그아웃',
            welcome: '님',
            guide: '이용안내',
            support: '고객센터',
            rental: '도서 대여',
            buy: '도서 구매',
            sell: '중고 장터',
            community: '커뮤니티',
            intro: '중헌책 소개',
            event: '이벤트',
            heroTitle: '당신의 인생 책을 만나보세요',
            heroSubtitle: '도서 대여, 구매부터 중고 거래까지 한번에',
            searchPlaceholder: '찾으시는 도서가 있나요?',
            searchButton: '검색',
            rentalDesc: '다양한 책을 마음껏 빌려보세요',
            buyTitle: '새 책 구매',
            buyDesc: '베스트셀러를 소장하세요',
            sellTitle: '중고 마켓',
            sellDesc: '안 보는 책을 이웃과 거래하세요',
            recommendationTitle: '🔥 이번 주 인기 도서',
            readyMsg: '준비중입니다',
            myPage: '마이페이지'
        },
        EN: {
            fontSize: 'Font Size',
            login: 'Login',
            signup: 'Sign Up',
            logout: 'Logout',
            welcome: '',
            guide: 'Guide',
            support: 'Support',
            rental: 'Rental',
            buy: 'Buy Books',
            sell: 'Used Market',
            community: 'Community',
            intro: 'About Us',
            event: 'Events',
            heroTitle: 'Find Your Life Changing Book',
            heroSubtitle: 'Rent, Buy, and Sell Books all in one place',
            searchPlaceholder: 'Search for books...',
            searchButton: 'Search',
            rentalDesc: 'Rent various books as much as you want',
            buyTitle: 'Buy New Books',
            buyDesc: 'Own the bestsellers',
            sellTitle: 'Used Market',
            sellDesc: 'Trade used books with neighbors',
            recommendationTitle: '🔥 Weekly Best Books',
            readyMsg: 'Coming Soon',
            myPage: 'My Page'
        }
    };

    const t = translations[language];

    return (
        <div className="main-container">
            {/* Top Bar */}
            <div className="top-bar">
                <div className="top-bar-content">
                    <div className="utility-left">
                        <div className="zoom-controls">
                            <span>{t.fontSize}</span>
                            <button onClick={handleZoomOut} className="btn-icon">-</button>
                            <button onClick={handleZoomIn} className="btn-icon">+</button>
                        </div>
                        <span className="divider">|</span>
                        <div className="lang-controls">
                            <span
                                className={`lang-opt ${language === 'KO' ? 'active' : ''}`}
                                onClick={() => setLanguage('KO')}
                            >
                                한국어
                            </span>
                            <span className="divider-small">/</span>
                            <span
                                className={`lang-opt ${language === 'EN' ? 'active' : ''}`}
                                onClick={() => setLanguage('EN')}
                            >
                                ENG
                            </span>
                        </div>
                    </div>
                    <div className="utility-right">
                        {userId ? (
                            <>
                                <span><strong>{userId}</strong>{t.welcome}</span>
                                <span className="divider">|</span>
                                <Link to="/mypage" style={{ textDecoration: 'none', color: 'inherit', fontSize: '0.9rem' }}>{t.myPage}</Link>
                                <span className="divider">|</span>
                                <button onClick={handleLogout} className="btn-text">{t.logout}</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">{t.login}</Link>
                                <span className="divider">|</span>
                                <Link to="/signup">{t.signup}</Link>
                            </>
                        )}
                        <span className="divider">|</span>
                        <span onClick={() => alert(t.readyMsg)} style={{ cursor: 'pointer' }}>{t.guide}</span>
                        <span className="divider">|</span>
                        <span onClick={() => alert(t.readyMsg)} style={{ cursor: 'pointer' }}>{t.support}</span>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className="main-header">
                <div className="logo" onClick={() => navigate('/')}>
                    중헌책
                </div>
                <nav className="main-nav">
                    <Link to="/" onClick={() => alert(t.readyMsg)}>{t.intro}</Link>
                    <Link to="/" onClick={() => alert(t.readyMsg)}>{t.event}</Link>
                    <Link to="/" onClick={() => alert(t.readyMsg)}>{t.rental}</Link>
                    <Link to="/purchase">{t.buy}</Link>
                    <Link to="/" onClick={() => alert(t.readyMsg)}>{t.sell}</Link>
                    <Link to="/board">{t.community}</Link>
                </nav>
            </header>

            {/* Page Content */}
            <Outlet context={{ t, language }} />
        </div>
    );
}
