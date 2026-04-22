import express from 'express';  
import Card from '../models/Card.model.js';
import { cardDetails } from '../controllers/card.contollers.js';
const router = express.Router();

router.post('/card_details', cardDetails);

export default router;