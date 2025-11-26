import express from 'express';
import { testConnection } from './database/connection.js';
import { Itemsrouter } from './routes/items.route.js'
import cors from "cors";

const app = express();

const PORT = process.env.PORT || 3000;

testConnection();

app.use(express.json());

app.use(cors());

app.use('/api', Itemsrouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});