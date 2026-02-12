import { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import MainSlider from '../components/MainSlider';
import '../App.css';

export default function Main() {
    const navigate = useNavigate();
    const [books, setBooks] = useState<any[]>([]);
    const { t } = useOutletContext<any>();

    useEffect(() => {
        // Fetch books from API
        fetch('http://localhost:3000/books')
            .then(res => res.json())
            .then(data => setBooks(data))
            .catch(err => console.error('Error fetching books:', err));
    }, []);

    return (
        <div className="main-content">

            {/* Hero Section */}
            {/* Hero Section replaced with Slider */}
            <MainSlider />

            {/* Categories Section */}
            <section className="categories">
                <div className="category-card" onClick={() => alert(t.readyMsg)}>
                    <span className="icon">📖</span>
                    <h3>{t.rental}</h3>
                    <p>{t.rentalDesc}</p>
                </div>
                <div className="category-card" onClick={() => navigate('/purchase')}>
                    <span className="icon">🛒</span>
                    <h3>{t.buyTitle}</h3>
                    <p>{t.buyDesc}</p>
                </div>
                <div className="category-card" onClick={() => alert(t.readyMsg)}>
                    <span className="icon">♻️</span>
                    <h3>{t.sellTitle}</h3>
                    <p>{t.sellDesc}</p>
                </div>
            </section>

            {/* Recommendations Section */}
            <section className="recommendations">
                <h2>{t.recommendationTitle}</h2>
                <div className="book-grid">
                    {books.map((book) => (
                        <div key={book.id} className="book-card">
                            <img
                                src={book.imageUrl}
                                alt={book.title}
                                className="book-cover-img"
                                style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                            />
                            <h3>{book.title}</h3>
                            <p>{book.author}</p>
                            <div className="book-status" style={{
                                marginTop: '0.5rem',
                                fontSize: '0.9rem',
                                color: book.status === 'AVAILABLE' ? '#10B981' : '#EF4444',
                                fontWeight: 'bold'
                            }}>
                                {book.status === 'AVAILABLE' ? '대여 가능' : '대여중'}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
