import express from 'express';
import { testConnection } from './database/connection.js';
import { Itemsrouter } from './routes/items.route.js'

const app = express();

const PORT = process.env.PORT || 3000;

testConnection();

app.use('/api', Itemsrouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});