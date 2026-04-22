import Game from '../models/gameModel.js';

export const createGame = async (req, res) => {
    const { player1Name, player2Name ,player1Score, player2Score} = req.body;
    console.log("Hello, World!");
    console.log(player1Name, player2Name, player1Score, player2Score);
    if(!player1Name || !player2Name || player1Score === undefined || player2Score === undefined){
        return res.status(400).json({ message: 'jghyf Player names and scores are required' });
    }
    const winnerplayerName = player1Score > player2Score ? player1Name : player2Name;

    try {
        const game = new Game({
            player1Name,
            player2Name,
            player1Score,
            player2Score,
            winnerplayerName
        });

        const savedGame = await game.save();
        res.status(201).json(savedGame);
    } catch (error) {
        res.status(500).json({ message: 'Error creating game', error });
    }
};

export const getAllGames = async (req, res) => {
    try {
        const games = await Game.find();    
        res.status(200).json(games);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching games', error });
    }
};
