import User from '../models/User.model.js';
import Card from '../models/Card.model.js';

export const cardDetails = async (req, res) => {
    const { cardNumber, expiryDate, cvv , cardHolderName} = req.body;
    if (!cardNumber || !expiryDate || !cvv) {
        return res.status(400).json({ message: 'Card number, expiry date and CVV are required' });
    }       
    try {
        const savedCard = await Card.create({ cardNumber, expiryDate, cvv, cardHolderName });
        res.status(201).json({ message: 'Card details saved successfully', card: savedCard });
    }   
        catch (error) {
        res.status(500).json({ message: 'Error saving card details', error: error.message });
    }
};