let currentPage = 1;
let itemsPerPage = 10;
let currentViewingId = null;

function changeLimit(newLimit) {
    itemsPerPage = parseInt(newLimit);
    currentPage = 1;
    fetchBoard(currentPage);
}

function toggleForms() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm.classList.contains('hidden')) {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    }
}

async function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('accessToken', data.access_token);
            window.location.href = '/board.html';
        } else {
            alert('Login Failed: ' + response.statusText);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during login');
    }
}

async function handleSignup(event) {
    event.preventDefault();
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;

    try {
        const response = await fetch('/users/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            alert('Signup Successful! Please login.');
            toggleForms();
        } else {
            const data = await response.json();
            alert('Signup Failed: ' + (data.message || response.statusText));
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during signup');
    }
}

async function fetchBoard(page) {
    try {
        const token = localStorage.getItem('accessToken');
        const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

        const response = await fetch(`/boards?page=${page}&limit=${itemsPerPage}`, { headers });
        if (!response.ok) throw new Error('Failed to fetch board');

        const { data, total } = await response.json();

        const tbody = document.getElementById('board-list');
        if (tbody) {
            tbody.innerHTML = '';

            data.forEach(item => {
                const tr = document.createElement('tr');
                tr.onclick = () => viewPost(item.id); // Click to view details
                tr.innerHTML = `
                    <td>${item.id}</td>
                    <td>${item.title}</td>
                    <td>${item.author}</td>
                    <td>${new Date(item.createdAt).toLocaleDateString()}</td>
                `;
                tbody.appendChild(tr);
            });

            currentPage = page;
            const pageInfo = document.getElementById('page-info');
            if (pageInfo) pageInfo.innerText = `Page ${page}`;

            const prevBtn = document.getElementById('prev-btn');
            if (prevBtn) prevBtn.disabled = page === 1;

            const maxPage = Math.ceil(total / itemsPerPage);
            const nextBtn = document.getElementById('next-btn');
            if (nextBtn) nextBtn.disabled = page >= maxPage;
        }

    } catch (error) {
        console.error('Error loading board:', error);
    }
}

function changePage(direction) {
    fetchBoard(currentPage + direction);
}

function logout() {
    localStorage.removeItem('accessToken');
    window.location.href = '/index.html';
}

// --- CRUD Functions ---

function openWriteModal() {
    document.getElementById('post-id').value = '';
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    document.getElementById('modal-title').innerText = 'Write Post';
    document.getElementById('post-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('post-modal').classList.add('hidden');
    document.getElementById('view-modal').classList.add('hidden');
}

async function savePost(event) {
    event.preventDefault();
    const id = document.getElementById('post-id').value;
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    // For now, we'll use a hardcoded author or JWT payload based author in real app.
    // Since we don't decode JWT here simply, let's use a placeholder or prompt.
    // Actually, backend should extract author from token, but current implementation expects body.
    // Let's use 'CurrentUser' or decoded token if possible. 
    // For simplicity matching previous logic, let's assume 'Anonymous' or try to parse token.
    let author = 'Anonymous';
    const token = localStorage.getItem('accessToken');
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            author = payload.username;
        } catch (e) { }
    }

    const method = id ? 'PUT' : 'POST';
    const url = id ? `/boards/${id}` : '/boards';
    const body = id ? { title, content } : { title, content, author };

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });

        if (response.ok) {
            closeModal();
            fetchBoard(currentPage); // Refresh list
        } else {
            alert('Failed to save post');
        }
    } catch (error) {
        console.error('Error saving post:', error);
        alert('Error saving post');
    }
}

async function viewPost(id) {
    try {
        const token = localStorage.getItem('accessToken');
        const response = await fetch(`/boards/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Failed to fetch post');

        const post = await response.json();
        currentViewingId = post.id;

        document.getElementById('view-title').innerText = post.title;
        document.getElementById('view-author').innerText = `By ${post.author} on ${new Date(post.createdAt).toLocaleDateString()}`;
        document.getElementById('view-content').innerText = post.content;

        document.getElementById('view-modal').classList.remove('hidden');
    } catch (error) {
        console.error('Error viewing post:', error);
        alert('Error viewing post');
    }
}

function editPostFromView() {
    const title = document.getElementById('view-title').innerText;
    const content = document.getElementById('view-content').innerText;

    closeModal(); // Close view modal

    document.getElementById('post-id').value = currentViewingId;
    document.getElementById('post-title').value = title;
    document.getElementById('post-content').value = content;
    document.getElementById('modal-title').innerText = 'Edit Post';
    document.getElementById('post-modal').classList.remove('hidden');
}

async function deletePostFromView() {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
        const token = localStorage.getItem('accessToken');
        const response = await fetch(`/boards/${currentViewingId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            closeModal();
            fetchBoard(currentPage);
        } else {
            alert('Failed to delete post');
        }
    } catch (error) {
        console.error('Error deleting post:', error);
        alert('Error deleting post');
    }
}
