const Express = require('express');
const app = Express();
const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
    try {
        // const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        // const data = await response.json();

        // res.json(data);

        const response = await fetch('https://jsonplaceholder.typicode.com/posts',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: 'foo',
                body: 'bar',
                userId: 1
            })
        });

        const data = await response.json();
        res.json(data);
    }catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Internal Server Error');
    }
});

console.log('Server is starting...');

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});