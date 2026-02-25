import express, { Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import logger from './src/utils/logger';
import connectDB from './src/config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Backend API is running' });
});

app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
});


process.on ('SIGINT', () => {
  logger.info ('server is closing...');
})