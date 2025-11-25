import express from 'express';
import { testConnection } from './database/connection.js';

const app = express();

const PORT = process.env.PORT || 3000;

testConnection();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});