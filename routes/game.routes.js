import express from 'express';  
import { createGame, getAllGames } from '../controllers/game.controllers.js';

const router = express.Router();    

router.post('/create', createGame);

router.get('/', getAllGames);   

export default router;

