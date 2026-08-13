import express from 'express';
import userRouter from './routes/user';

const app = express();

// Middleware
app.use(express.json());

// Pass the database to the router
app.use('/users', userRouter);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

export default app;