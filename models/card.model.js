import mongoose from "mongoose";
const cardSchema = new mongoose.Schema({
    cardNumber: {
        type: String,
        required: true  
    },
    cardHolderName: {
        type: String,   
        required: true
    },
    expiryDate: {
        type: String,
        required: true
    },
    cvv: {
        type: String,
        required: true  
    }
}, {
    timestamps: true
});
const Card = mongoose.models.Card || mongoose.model('Card', cardSchema);

export default Card;