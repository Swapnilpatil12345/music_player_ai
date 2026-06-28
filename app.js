// This app uses microservice architecture
import 'dotenv/config';
import express from 'express';
import ejs from 'ejs';
import path from 'path';
import morgan from 'morgan';
import { fileURLToPath } from 'url';
import logger from './logger.js';

const __dirname = path.resolve();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(morgan('dev', {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  }));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => {
  logger.info(`${req.method} ${req.url} - Rendering index page`);
  res.render('index');
});

app.get('/api/songs', (req, res) => {
  logger.info(`${req.method} ${req.url} - Fetching songs from backend`);
  console.log(`${req.method} ${req.url} - Fetching songs from backend`);
  const songs = [
    {
      id: 1,
      title: 'SoundHelix Song 1',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    },
    {
      id: 2,
      title: 'SoundHelix Song 2',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    },
    {
      id: 3,
      title: 'SoundHelix Song 3',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    },
    {
      id: 4,
      title: 'SoundHelix Song 4',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    },
    {
      id: 5,
      title: 'SoundHelix Song 5',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    },
    {
      id: 6,
      title: 'SoundHelix Song 6',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    },
    {
      id: 7,
      title: 'SoundHelix Song 7',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    },
    {
      id: 8,
      title: 'SoundHelix Song 8',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    },
    {
      id: 9,
      title: 'SoundHelix Song 9',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    },
    {
      id: 10,
      title: 'SoundHelix Song 10',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    },
    {
      id: 11,
      title: 'SoundHelix Song 11',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    },
    {
      id: 12,
      title: 'SoundHelix Song 12',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    },
    {
      id: 13,
      title: 'SoundHelix Song 13',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    },
    {
      id: 14,
      title: 'SoundHelix Song 14',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    },
    {
      id: 15,
      title: 'SoundHelix Song 15',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    },
    {
      id: 16,
      title: 'SoundHelix Song 16',
      url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    },
  ];

  logger.info(`${req.method} ${req.url} - ${songs.length} songs fetched`);
  console.log(`${req.method} ${req.url} - ${songs.length} songs fetched`);console.log(songs);

  res.json(songs);
});

app.use((err, req, res, next) => {
    logger.error(`${req.method} ${req.url} - ${err.message}`, { error: err });
    return res.status(500).json({ error: 'Internal server error' });
  });

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

export default app;