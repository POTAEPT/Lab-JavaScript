fetch('http://jsonplaceholder.typicode.com/posts/1/comments')
    .then(response => response.json())
    .then(data => console.log(data))