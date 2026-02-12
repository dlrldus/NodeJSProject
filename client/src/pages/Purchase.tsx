import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

interface Book {
    id: number;
    title: string;
    author: string;
    publisher: string;
    isBestseller: boolean;
    status: string;
    imageUrl: string;
    rentalPrice: number;
    salePrice: number;
}

export default function Purchase() {
    const navigate = useNavigate();
    const [books, setBooks] = useState<Book[]>([]);
    const [interests, setInterests] = useState<Set<number>>(new Set());

    useEffect(() => {
        // Fetch Books
        fetch('http://localhost:3000/books')
            .then(res => res.json())
            .then(data => {
                setBooks(data);
            })
            .catch(err => console.error('Error fetching books:', err));

        // Fetch User Interests
        const userId = localStorage.getItem('userId');
        if (userId) {
            fetch(`http://localhost:3000/users/${userId}`)
                .then(res => res.json())
                .then(userData => {
                    return fetch(`http://localhost:3000/interests/user/${userData.id}`);
                })
                .then(res => res.json())
                .then((data: any[]) => {
                    const interestSet = new Set(data.map(item => item.bookId));
                    setInterests(interestSet);
                })
                .catch(err => console.error('Error fetching interests:', err));
        }
    }, []);

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', width: '100%', boxSizing: 'border-box' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#4A3B32' }}>📖 도서 구매</h1>

                <div className="book-list" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'stretch' }}>
                    {books.map((book) => (
                        <div key={book.id} className="book-card-horizontal" style={{
                            display: 'flex',
                            gap: '1.5rem',
                            padding: '1rem',
                            background: 'white',
                            borderRadius: '12px',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            alignItems: 'center'
                        }}>
                            <img
                                src={book.imageUrl}
                                alt={book.title}
                                className="book-cover-img"
                                style={{ width: '120px', height: '180px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                            />
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '180px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>{book.title}</h3>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
                                    {book.author} | {book.publisher}
                                </p>
                            </div>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-end',
                                gap: '0.5rem',
                                minWidth: '120px'
                            }}>
                                <button
                                    onClick={async (e) => {
                                        e.stopPropagation();
                                        const token = localStorage.getItem('accessToken');
                                        const userId = localStorage.getItem('userId');
                                        if (!token || !userId) {
                                            alert("로그인이 필요한 서비스입니다.");
                                            return;
                                        }

                                        try {
                                            const userRes = await fetch(`http://localhost:3000/users/${userId}`);
                                            const userData = await userRes.json();
                                            const numericUserId = userData.id;

                                            const res = await fetch('http://localhost:3000/interests', {
                                                method: 'POST',
                                                headers: { 'Content-Type': 'application/json' },
                                                body: JSON.stringify({ userId: numericUserId, bookId: book.id })
                                            });

                                            if (res.ok) {
                                                const data = await res.json();
                                                if (data.status === 'added') {
                                                    setInterests(prev => new Set(prev).add(book.id));
                                                    alert("관심 도서에 등록되었습니다.");
                                                } else {
                                                    const next = new Set(interests);
                                                    next.delete(book.id);
                                                    setInterests(next);
                                                    alert("관심 도서에서 해제되었습니다.");
                                                }
                                            }
                                        } catch (error) {
                                            console.error("Error toggling interest:", error);
                                        }
                                    }}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem', marginBottom: 'auto' }}
                                >
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill={interests.has(book.id) ? "#FFD700" : "none"}
                                        stroke={interests.has(book.id) ? "#FFD700" : "#ccc"}
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                </button>
                                <div style={{ fontSize: '0.9rem', color: '#666' }}>판매가</div>
                                <div style={{ fontWeight: 'bold', color: '#D97706', fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                                    {(book.salePrice || 0).toLocaleString()}원
                                </div>
                                <button
                                    className="btn primary"
                                    style={{ width: '100px', padding: '0.5rem', fontSize: '0.9rem', marginTop: '1.5rem' }}
                                    onClick={() => {
                                        const token = localStorage.getItem('accessToken');
                                        if (!token) {
                                            alert("로그인이 필요한 서비스입니다.");
                                            return;
                                        }
                                        navigate('/order', { state: { book } });
                                    }}
                                >
                                    구매하기
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
