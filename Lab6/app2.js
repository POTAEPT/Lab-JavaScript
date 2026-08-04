
const URL = 'https://jsonplaceholder.typicode.com/posts';

async function search(query = "") { //
    try {
        const url = query ? `${URL}?q=${query}` : URL;
        const response = await fetch(url);
        const data = await response.json();
        
        renderData(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function renderData(data_posts) {
    const container = document.querySelector("div[data-container='posts']"); 
    const template = document.querySelector("div[data-items='posts']"); 

    const existingRows = container.querySelectorAll('.cloned-row');
    existingRows.forEach(row => row.remove());

    data_posts.slice(0, 10).forEach(element => {

        const postElement = template.cloneNode(true); 
        
        postElement.style.display = ""; 
        postElement.classList.add('cloned-row'); 
        

        postElement.querySelector("div[data-item='id']").textContent = element.id; 
        postElement.querySelector("div[data-item='title']").textContent = element.title;
        postElement.querySelector("div[data-item='body']").textContent = element.body; 
        postElement.querySelector("div[data-item='userId']").textContent = element.userId;


        const btnDelete = postElement.querySelector('.btn-delete');
        btnDelete.addEventListener('click', () => deletePost(element.id, postElement));

        const btnUpdate = postElement.querySelector('.btn-update');
        btnUpdate.addEventListener('click', () => updatePost(element.id));


        container.append(postElement); 
    });
}

async function deletePost(id, elementNode) {
    try {
        const response = await fetch(`${URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            elementNode.remove();
            console.log(`Deleted Post ID: ${id}`);
        }
    } catch (error) {
        console.error("Error deleting data:", error);
    }
}

async function addPost() {
    const newPost = {
        title: 'New Security Post',
        body: 'Analyzing Vulnerabilities step-by-step.',
        userId: 1,
    };

    try {
        const response = await fetch(URL, {
            method: 'POST',
            body: JSON.stringify(newPost),
            headers: { 'Content-type': 'application/json; charset=UTF-8' },
        });
        const data = await response.json();
        console.log("Added New Post:", data);
        alert("Added New Post with ID: " + data.id);
    } catch (error) {
        console.error("Error adding data:", error);
    }
}


function updatePost(id) {
    console.log(`Trigger Update for Post ID: ${id}`);
    alert(`Update Data ID: ${id}`);
}


document.getElementById('btnSearch').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value;
    search(query);
});

document.getElementById('btnAdd').addEventListener('click', addPost);


search();