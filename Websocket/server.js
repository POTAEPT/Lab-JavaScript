const express = require('express');
const app = express();

const WebSocket = require('ws');    
const http = require('http');
const server = http.createServer(app);
const wss = new WebSocket.Server({ server: server });

app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    console.log('New client connected');

    ws.on('message', (message) => {
        const safeMessage = message.toString();
        console.log(`Received message: ${safeMessage}`);
        
        clients.forEach(client => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(safeMessage);
            }
        });
        ws.send(`Server connected`); 
    });
    
    ws.on('close', () => {
        console.log('Client disconnected');
        clients.delete(ws);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});