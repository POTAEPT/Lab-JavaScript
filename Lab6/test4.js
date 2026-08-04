fetch('http://jsonplaceholder.typicode.com/posts/1',{
    method: 'PATCH',
    body: JSON.stringify({
        title: 'foo'
    }),
    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
})
.then(response => response.json())
.then(data => console.log(data))
