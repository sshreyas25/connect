import express from 'express';

import {connectDB} from './database/connection.js';    
import dotenv from 'dotenv'
dotenv.config()

import User from './routes/user.routes.js';
import Card from './routes/card.routes.js';
import Game from './routes/game.routes.js';
import Student from './routes/student.routes.js';

const PORT = process.env.PORT || process.env.port || 3000;

const app =express();
app.use(express.json());


app.get('/',(req,res) => {
    res.status(200).json({message: 'Hello World!'});
})

app.use('/api/v1/users', User);
app.use('/api/v1/cards', Card);
app.use('/api/v1/games', Game);
app.use('/api/v1/students', Student);
app.listen(PORT,async()=>{
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
});
