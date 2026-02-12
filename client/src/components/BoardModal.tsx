import { useState, useEffect } from 'react';
import axios from 'axios';

interface BoardModalProps {
    type: 'create' | 'view' | 'edit';
    board: any;
    onClose: () => void;
    onRefresh: () => void;
    setModalType: (type: 'create' | 'view' | 'edit') => void;
}

export default function BoardModal({ type, board, onClose, onRefresh, setModalType }: BoardModalProps) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (board && (type === 'view' || type === 'edit')) {
            setTitle(board.title);
            setContent(board.content);
        } else {
            setTitle('');
            setContent('');
        }
    }, [board, type]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('accessToken');
        const headers = { Authorization: `Bearer ${token}` };

        try {
            if (type === 'create') {
                // Author is hardcoded or should be decoded from token
                await axios.post('http://localhost:3000/boards', { title, content, author: 'User' }, { headers });
            } else if (type === 'edit') {
                await axios.put(`http://localhost:3000/boards/${board.id}`, { title, content }, { headers });
            }
            onRefresh();
        } catch (error) {
            alert('저장 실패');
        }
    };

    const handleDelete = async () => {
        if (!confirm('정말 삭제하시겠습니까?')) return;
        const token = localStorage.getItem('accessToken');
        try {
            await axios.delete(`http://localhost:3000/boards/${board.id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            onRefresh();
        } catch (error) {
            alert('삭제 실패');
        }
    };

    if (type === 'view') {
        return (
            <div className="modal">
                <div className="modal-content form-container" style={{ maxWidth: '500px', margin: 0 }}>
                    <h2 style={{ marginBottom: '0.5rem' }}>{board?.title}</h2>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-sub)', marginBottom: '1.5rem' }}>
                        작성자: {board?.author} | 작성일: {new Date(board?.createdAt).toLocaleDateString()}
                    </p>
                    <div
                        style={{
                            minHeight: '100px',
                            padding: '1rem',
                            background: '#F9FAFB',
                            borderRadius: '0.5rem',
                            marginBottom: '1.5rem',
                            whiteSpace: 'pre-wrap',
                        }}
                    >
                        {board?.content}
                    </div>
                    <div className="modal-actions" style={{ display: 'flex', gap: '1rem' }}>
                        <button type="button" className="btn secondary" onClick={onClose}>
                            닫기
                        </button>
                        <button type="button" className="btn primary" onClick={() => setModalType('edit')}>
                            수정
                        </button>
                        <button
                            type="button"
                            className="btn"
                            style={{ backgroundColor: '#EF4444' }}
                            onClick={handleDelete}
                        >
                            삭제
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="modal">
            <div className="modal-content form-container" style={{ maxWidth: '500px', margin: 0 }}>
                <h2>{type === 'create' ? '게시글 작성' : '게시글 수정'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>제목</label>
                        <input
                            type="text"
                            required
                            placeholder="제목을 입력하세요"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label>내용</label>
                        <textarea
                            rows={5}
                            required
                            placeholder="내용을 입력하세요"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '1px solid #E5E7EB',
                                borderRadius: '0.75rem',
                                outline: 'none',
                                boxSizing: 'border-box',
                                fontFamily: 'inherit',
                            }}
                        ></textarea>
                    </div>
                    <div className="modal-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button type="button" className="btn secondary" onClick={onClose}>
                            취소
                        </button>
                        <button type="submit" className="btn primary">
                            저장
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
