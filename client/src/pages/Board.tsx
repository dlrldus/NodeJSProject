import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import BoardModal from '../components/BoardModal';

interface BoardItem {
    id: number;
    title: string;
    author: string;
    createdAt: string;
    content: string;
}

export default function Board() {
    const [boards, setBoards] = useState<BoardItem[]>([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [modalType, setModalType] = useState<'create' | 'view' | 'edit' | null>(null);

    const [selectedBoard, setSelectedBoard] = useState<BoardItem | null>(null);
    const [username, setUsername] = useState('');

    const navigate = useNavigate();

    const fetchBoards = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) return;

            const response = await axios.get(`http://localhost:3000/boards`, {
                params: { page, limit },
                headers: { Authorization: `Bearer ${token}` },
            });
            setBoards(response.data.data);
            setTotal(response.data.total);
        } catch (error) {
            console.error('Error fetching boards:', error);
        }
    };

    const parseJwt = (token: string) => {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return null;
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            alert('로그인이 필요합니다.');
            navigate('/');
            return;
        }

        let savedUsername = localStorage.getItem('username');
        console.log('Token:', token);
        console.log('Saved Username (localStorage):', savedUsername);

        if (!savedUsername) {
            const decoded = parseJwt(token);
            console.log('Decoded JWT:', decoded);
            if (decoded && decoded.username) {
                savedUsername = decoded.username;
                localStorage.setItem('username', savedUsername as string);
            }
        }
        console.log('Final Username State:', savedUsername || 'User');
        setUsername(savedUsername || 'User');
        fetchBoards();
    }, [page, limit, navigate]);


    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('username');
        navigate('/');
    };

    const openCreateModal = () => {
        setSelectedBoard(null);
        setModalType('create');
    };

    const openViewModal = (board: BoardItem) => {
        setSelectedBoard(board);
        setModalType('view');
    };

    const closeModal = () => {
        setModalType(null);
        setSelectedBoard(null);
    };

    const refreshBoard = () => {
        fetchBoards();
        closeModal();
    };

    const handleDownloadExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(boards);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "BoardData");
        XLSX.writeFile(workbook, "board_list.xlsx");
    };

    return (
        <div className="container">
            <div className="form-container board-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <span><strong>{username}</strong>님 환영합니다</span>
                    <button onClick={handleLogout} className="btn secondary" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
                        로그아웃
                    </button>
                </div>
                <h2>자유 게시판</h2>
                <p className="subtitle">최신 게시글 목록입니다</p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <button className="btn primary" onClick={openCreateModal} style={{ width: 'auto' }}>
                        + 글쓰기
                    </button>
                    <button className="btn secondary" onClick={handleDownloadExcel} style={{ width: 'auto', marginLeft: '0.5rem' }}>
                        엑셀 다운로드
                    </button>
                    <select
                        value={limit}
                        onChange={(e) => setLimit(Number(e.target.value))}
                        style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #E5E7EB' }}
                    >
                        <option value="5">5개씩 보기</option>
                        <option value="10">10개씩 보기</option>
                        <option value="20">20개씩 보기</option>
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '10%' }}>번호</th>
                            <th style={{ width: '50%' }}>제목</th>
                            <th style={{ width: '20%' }}>작성자</th>
                            <th style={{ width: '20%' }}>작성일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {boards.map((board) => (
                            <tr key={board.id} onClick={() => openViewModal(board)} style={{ cursor: 'pointer' }}>
                                <td>{board.id}</td>
                                <td>{board.title}</td>
                                <td>{board.author}</td>
                                <td>{new Date(board.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="pagination">
                    <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                        이전
                    </button>
                    <span style={{ alignSelf: 'center', fontWeight: 500, color: 'var(--text-sub)' }}>
                        {page}페이지
                    </span>
                    <button
                        disabled={page >= Math.ceil(total / limit)}
                        onClick={() => setPage(page + 1)}
                    >
                        다음
                    </button>
                </div>

            </div>

            {modalType && (
                <BoardModal
                    type={modalType}
                    board={selectedBoard}
                    onClose={closeModal}
                    onRefresh={refreshBoard}
                    setModalType={setModalType}
                />
            )}
        </div>
    );
}
