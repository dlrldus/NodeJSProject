import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Order() {
    const location = useLocation();
    const navigate = useNavigate();
    const book = location.state?.book;

    const [quantity, setQuantity] = useState(1);
    const [useMemberInfo, setUseMemberInfo] = useState(false);

    const [form, setForm] = useState({
        name: '',
        phone: '',
        address: ''
    });

    const handleQuantityChange = (type: 'increase' | 'decrease') => {
        if (type === 'increase') {
            setQuantity(prev => prev + 1);
        } else {
            setQuantity(prev => (prev > 0 ? prev - 1 : 0));
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value);
        // Allow 0 or empty (treated as 0) during typing
        if (!isNaN(val)) {
            setQuantity(val);
        } else if (e.target.value === '') {
            setQuantity(0);
        }
    };

    useEffect(() => {
        if (useMemberInfo) {
            const userId = localStorage.getItem('userId');
            if (userId) {
                fetch(`http://localhost:3000/users/${userId}`)
                    .then(res => res.json())
                    .then(data => {
                        setForm(prev => ({
                            ...prev,
                            name: data.nickname || data.userId || '', // Fallback to userId if nickname is missing
                            phone: data.phoneNumber || '',
                            address: `${data.address || ''} ${data.detailAddress || ''}`.trim()
                        }));
                    })
                    .catch(err => console.error('Error fetching user info:', err));
            }
        } else {
            // Optional: Clear form when unchecked? 
            // For now, let's keep the data or maybe clear it. 
            // User might want to edit it after unchecking. Let's keep it.
            setForm({
                name: '',
                phone: '',
                address: ''
            });
        }
    }, [useMemberInfo]);

    if (!book) {
        return (
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <h2>잘못된 접근입니다.</h2>
                <button onClick={() => navigate('/purchase')} className="btn primary">
                    도서 목록으로 돌아가기
                </button>
            </div>
        );
    }

    const totalPrice = (book.salePrice || 0) * quantity;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (quantity < 1) {
            alert("최소 1권 이상 주문해야 합니다.");
            return;
        }

        if (!form.name || !form.phone || !form.address) {
            alert("배송 정보를 모두 입력해주세요.");
            return;
        }

        const userId = localStorage.getItem('userId'); // This is the string ID (e.g. 'dlrldus')
        // We typically need the numeric ID for the foreign key. 
        // Ideally, we should fetch the numeric ID when fetching user info, or the backend should handle the lookup.
        // For now, let's assume the backend 'orders' endpoint expects the numeric ID in `userId` field (User entity ID),
        // OR we can pass the string ID and let backend find it.
        // Given `Order` entity has `@ManyToOne(() => User)`, it expects a User object or ID.
        // Let's rely on the fact that we fetched detailed user info earlier.
        // Wait, we didn't store the numeric ID yet. 
        // Let's try to pass what we have. API likely needs integer ID.
        // The `fetch` in useEffect gets the user data. Let's store the full user object or numeric ID.

        // Quick fix: Fetch user info again or store it in state.
        // Better: Update state to store full user object.
        // For this step, I will modify the submit logic to use the numeric ID if available, or fetch it.
        // Actually, since we need to ship this, let's assume `localStorage.getItem('userSeq')` exists? No, user didn't say so.
        // Let's modify the useEffect to store the numeric ID.

        // const token = localStorage.getItem('accessToken'); // Assuming auth token exists if we need it, but we might just use userId.

        try {
            // 1. Get numeric User ID if we don't have it.
            // We can do this by calling the user endpoint again or storing it.
            // Let's assume we can GET /users/:userIdString to get the ID.
            // user.entity.ts shows `userId` is the string column, `id` is the number.

            let numericId = 0;
            if (userId) {
                const res = await fetch(`http://localhost:3000/users/${userId}`);
                const userData = await res.json();
                numericId = userData.id;
            }

            if (!numericId) {
                alert("로그인 정보가 유효하지 않습니다.");
                return;
            }

            const orderData = {
                userId: numericId,
                bookId: book.id,
                bookTitle: book.title,
                quantity,
                totalPrice,
                receiverName: form.name,
                receiverPhone: form.phone,
                shippingAddress: form.address,
                status: 'PENDING'
            };

            const response = await fetch('http://localhost:3000/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (response.ok) {
                alert(`총 ${totalPrice.toLocaleString()}원 주문이 성공적으로 접수되었습니다!`);
                navigate('/'); // Go to main page or order history
            } else {
                const errorText = await response.text();
                alert(`주문 실패: ${errorText}`);
            }
        } catch (error) {
            console.error('Order error:', error);
            alert("주문 중 오류가 발생했습니다.");
        }
    };

    return (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', width: '100%', boxSizing: 'border-box', minWidth: '1050px' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#4A3B32' }}>주문서 작성</h1>

                <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
                    {/* Left Column: Image */}
                    <div style={{ flex: '1', maxWidth: '400px' }}>
                        <img
                            src={book.imageUrl}
                            alt={book.title}
                            style={{
                                width: '100%',
                                borderRadius: '12px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
                            }}
                        />
                    </div>

                    {/* Right Column: details + form */}
                    <div style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', lineHeight: '1.2' }}>{book.title}</h2>
                        <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1.1rem' }}>{book.author} | {book.publisher}</p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', padding: '1.5rem', background: '#f9fafb', borderRadius: '8px' }}>
                            <span style={{ fontSize: '1.1rem', color: '#333' }}>판매가</span>
                            <span style={{ fontSize: '2rem', fontWeight: '800', color: '#D97706' }}>
                                {(book.salePrice || 0).toLocaleString()}원
                            </span>
                        </div>

                        {/* Quantity Control */}
                        <div style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span style={{ fontSize: '1.1rem', fontWeight: '600', color: '#333' }}>수량</span>
                                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '4px', background: 'white' }}>
                                    <button
                                        type="button"
                                        onClick={() => handleQuantityChange('decrease')}
                                        style={{ border: 'none', background: 'none', padding: '0.8rem 1.2rem', cursor: 'pointer', color: '#555', fontSize: '1.2rem' }}
                                    >
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={handleInputChange}
                                        style={{ width: '60px', border: 'none', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold', padding: '0.5rem 0', outline: 'none' }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleQuantityChange('increase')}
                                        style={{ border: 'none', background: 'none', padding: '0.8rem 1.2rem', cursor: 'pointer', color: '#555', fontSize: '1.2rem' }}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right', fontSize: '1.2rem', color: '#666' }}>
                                총 상품 금액: <span style={{ fontWeight: 'bold', color: '#D97706' }}>{totalPrice.toLocaleString()}원</span>
                            </div>
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '0 0 2rem 0' }} />

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>배송 정보</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="checkbox"
                                        id="memberInfo"
                                        checked={useMemberInfo}
                                        onChange={(e) => setUseMemberInfo(e.target.checked)}
                                        style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
                                    />
                                    <label htmlFor="memberInfo" style={{ margin: 0, cursor: 'pointer', fontSize: '1rem', userSelect: 'none' }}>회원정보 가져오기</label>
                                </div>
                            </div>

                            <div className="input-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>주문자 이름</label>
                                <input
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    placeholder="이름을 입력하세요"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                />
                            </div>
                            <div className="input-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>전화번호</label>
                                <input
                                    type="tel"
                                    required
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })}
                                    placeholder="010-0000-0000"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                />
                            </div>
                            <div className="input-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>배송지 주소</label>
                                <input
                                    type="text"
                                    required
                                    value={form.address}
                                    onChange={e => setForm({ ...form, address: e.target.value })}
                                    placeholder="주소를 입력하세요"
                                    style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                />
                            </div>

                            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                                <button
                                    type="button"
                                    className="btn secondary"
                                    onClick={() => navigate(-1)}
                                    style={{ flex: 1, padding: '1.2rem', fontSize: '1.1rem' }}
                                >
                                    취소
                                </button>
                                <button type="submit" className="btn primary" style={{ flex: 2, padding: '1.2rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                                    {totalPrice.toLocaleString()}원 결제하기
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
