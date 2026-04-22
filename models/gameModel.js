import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
    player1Name: {
        type: String,
        required: true  
    },
    player2Name: {
        type: String,   
        required: true
    },
    player1Score: {     
        type: Number,
        required: true,
        default: 0  
    },
    player2Score: {
        type: Number,   
        required: true,
        default: 0  
    },
    winnerplayerName: {
        type: String,   
        required: false     
    }
}, {
    timestamps: true
}); 

const Game = mongoose.models.Game || mongoose.model('Game', gameSchema);

export default Game;