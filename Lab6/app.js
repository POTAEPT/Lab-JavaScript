const userList = document.getElementById('userList');
const postList = document.getElementById('postList');
const prevPageBtn = document.getElementById('prevPageBtn');
const nextPageBtn = document.getElementById('nextPageBtn');
const pageNumber = document.getElementById('pageNumber');

let users = [];
let currentPage = 1;
const usersPerPage = 3;
const apiURL = 'https://jsonplaceholder.typicode.com';

function showPage(page) {
    userList.innerHTML = '';
    
    const startIndex = (page - 1) * usersPerPage;
    const endIndex = startIndex + usersPerPage;
    
    const pageUsers = users.slice(startIndex, endIndex);
    
    pageUsers.forEach(user => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-info text-white fw-bold'; 
        btn.textContent = user.name;
        
        btn.addEventListener('click', () => {
            postList.innerHTML = '<li class="list-group-item text-muted">...</li>';
            fetchPostsByUser(user.id);
        });
        
        userList.appendChild(btn);
    });

    const totalPages = Math.ceil(users.length / usersPerPage);
    pageNumber.textContent = `Page ${currentPage} of ${totalPages}`;
    
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
}

prevPageBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
});

nextPageBtn.addEventListener('click', () => {
    const totalPages = Math.ceil(users.length / usersPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
    }
}); 

async function fetchUsers() {
    try {
        const response = await fetch(`${apiURL}/users`);
        users = await response.json();
        showPage(currentPage);
    } catch (error) {
        console.error(error);
    }
}

async function fetchPostsByUser(userId) {
    try {
        const response = await fetch(`${apiURL}/posts?userId=${userId}`);
        const posts = await response.json();

        postList.innerHTML = '';

        if (posts.length === 0) {
            postList.innerHTML = '<li class="list-group-item text-danger">ไม่พบ Post</li>';
            return;
        }

        posts.forEach(post => {
            const li = document.createElement('li');
            li.className = 'list-group-item'; 
            li.textContent = post.title;
            postList.appendChild(li);
        });
    } catch (error) {
        console.error(error);
    }
}

fetchUsers();