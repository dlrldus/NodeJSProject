import { useState, useEffect } from 'react';
import '../App.css';

export default function MainSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            title: "당신의 인생 책을 만나보세요",
            subtitle: "중헌책에서 추천하는 이달의 도서",
            description: "마음을 울리는 감동적인 이야기부터 지식을 넓혀주는 인문학까지, 다양한 책들이 여러분을 기다립니다.",
            image: "/books/book1.jpg",
            color: "#8D6E63"
        },
        {
            id: 2,
            title: "베스트셀러 특별 기획전",
            subtitle: "지금 가장 사랑받는 이야기",
            description: "독자들이 선택한 화제의 베스트셀러를 만나보세요. 놓치면 후회할 명작들을 엄선했습니다.",
            image: "/books/book2.jpg",
            color: "#6D4C41"
        },
        {
            id: 3,
            title: "중고 서적 매입 서비스",
            subtitle: "잠자는 책 깨우기",
            description: "다 읽은 책, 책장에만 두지 마세요. 중헌책이 정성껏 매입하여 새로운 주인을 찾아드립니다.",
            image: "/books/book3.jpg",
            color: "#D7CCC8"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="main-slider-container">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`custom-slide-item ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundColor: slide.color }}
                >
                    <div className="custom-slide-content">
                        <div className="slide-text-content">
                            <span className="slide-subtitle">{slide.subtitle}</span>
                            <h2>{slide.title}</h2>
                            <p>{slide.description}</p>
                            <button className="slide-btn">자세히 보기</button>
                        </div>
                        <div className="slide-image-content">
                            <img src={slide.image} alt={slide.title} />
                        </div>
                    </div>
                </div>
            ))}

            <button className="custom-nav-btn prev" onClick={prevSlide}>&#10094;</button>
            <button className="custom-nav-btn next" onClick={nextSlide}>&#10095;</button>

            <div className="custom-dots">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
}
