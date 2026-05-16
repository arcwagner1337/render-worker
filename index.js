const express = require('express');
const axios = require('axios');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
    const targetUrl = req.query.url;

    if (!targetUrl) {
        return res.status(400).json({ error: 'Параметр url обязателен' });
    }

    try {
        // Делаем запрос к Last.fm с сервера Render
        const response = await axios.get(targetUrl, {
            headers: {
                // Маскируемся под обычный браузер, чтобы Last.fm не ругался
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        
        // Возвращаем JSON обратно в C#
        res.json(response.data);
    } catch (error) {
        console.error('Ошибка проксирования:', error.message);
        
        // Если сам Last.fm вернул ошибку, пробрасываем её статус и текст
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Прокси запущен на порту ${PORT}`);
});