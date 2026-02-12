import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface Order {
    id: number;
    bookTitle: string;
    quantity: number;
    totalPrice: number;
    orderDate: string;
    status: string;
}

export default function MyOrderList() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            const userId = localStorage.getItem('userId');

            if (!userId) {
                alert("로그인이 필요합니다.");
                navigate('/login');
                return;
            }

            try {
                // 1. Get numeric User ID
                const userRes = await axios.get(`http://localhost:3000/users/${userId}`);
                const numericId = userRes.data.id;

                // 2. Fetch Orders
                const orderRes = await axios.get(`http://localhost:3000/orders/user/${numericId}`);
                setOrders(orderRes.data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [navigate]);

    return (
        <div style={{ maxWidth: '1000px', margin: '4rem auto', padding: '0 2rem' }}>
            <h1 style={{ fontSize: '2rem', color: '#4A3B32', marginBottom: '2rem', textAlign: 'center' }}>주문 내역</h1>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>로딩 중...</div>
            ) : orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#f9fafb', borderRadius: '12px', color: '#666' }}>
                    <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>아직 주문 내역이 없습니다.</p>
                    <button
                        onClick={() => navigate('/purchase')}
                        className="btn primary"
                        style={{ padding: '0.8rem 1.5rem' }}
                    >
                        책 구경하러 가기
                    </button>
                </div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #333', color: '#333' }}>
                            <th style={{ padding: '1rem', textAlign: 'center', width: '15%' }}>주문일자</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>상품 정보</th>
                            <th style={{ padding: '1rem', textAlign: 'center', width: '10%' }}>수량</th>
                            <th style={{ padding: '1rem', textAlign: 'center', width: '15%' }}>결제금액</th>
                            <th style={{ padding: '1rem', textAlign: 'center', width: '15%' }}>상태</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1.5rem 1rem', textAlign: 'center', color: '#666' }}>
                                    {new Date(order.orderDate).toLocaleDateString()}
                                </td>
                                <td style={{ padding: '1.5rem 1rem', textAlign: 'left' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#333' }}>
                                        {order.bookTitle}
                                    </span>
                                </td>
                                <td style={{ padding: '1.5rem 1rem', textAlign: 'center', color: '#555' }}>
                                    {order.quantity}권
                                </td>
                                <td style={{ padding: '1.5rem 1rem', textAlign: 'center', fontWeight: 'bold', color: '#4A3B32' }}>
                                    {order.totalPrice.toLocaleString()}원
                                </td>
                                <td style={{ padding: '1.5rem 1rem', textAlign: 'center' }}>
                                    <span style={{
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem',
                                        fontWeight: 'bold',
                                        backgroundColor: order.status === 'PENDING' ? '#FEF3C7' : '#D1FAE5',
                                        color: order.status === 'PENDING' ? '#D97706' : '#059669'
                                    }}>
                                        {order.status === 'PENDING' ? '준비중' : '배송완료'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                <button
                    onClick={() => navigate('/mypage')}
                    className="btn secondary"
                    style={{ padding: '0.8rem 1.5rem' }}
                >
                    마이페이지로 돌아가기
                </button>
            </div>
        </div>
    );
}
