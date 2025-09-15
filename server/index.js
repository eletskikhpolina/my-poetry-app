const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());

const poems = [
  {
    author: "Пушкин",
    lines: "Мороз и солнце; день чудесный!\nЕще ты дремлешь, друг прелестный —\nПора, красавица, проснись:\nОткрой сомкнуты негой взоры"
  },
  {
    author: "Лермонтов",
    lines: "Выхожу один я на дорогу;\nСквозь туман кремнистый путь блестит;\nНочь тиха. Пустыня внемлет Богу,\nИ звезда с звездою говорит."
  },
  {
    author: "Блок",
    lines: "Ночь, улица, фонарь, аптека,\nБессмысленный и тусклый свет.\nЖиви ещё хоть четверть века —\nВсё будет так. Исхода нет."
  },
  {
    author: "Есенин",
    lines: "Ты жива еще, моя старушка?\nЖив и я. Привет тебе, привет!\nПусть струится над твоей избушкой\nТот вечерний несказанный свет."
  }
];

let currentIndex = 0;

app.get('/api/poem', (req, res) => {
  const poem = poems[currentIndex];
  currentIndex = (currentIndex + 1) % poems.length;
  res.json(poem);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});

app.get('/api/search', (req, res) => {
  const term = req.query.term?.toLowerCase();  

  if (!term) {
    return res.status(400).json({ error: 'Не указано слово для поиска' });
  }

  const results = poems.filter(poem =>
    poem.lines.toLowerCase().includes(term) || poem.author.toLowerCase().includes(term)
  );

  res.json(results);  
});



/* node index.js сервер
npm run dev  клиент*/
