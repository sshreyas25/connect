import User from '../models/User.model.js';
import { sendVerificationEmail } from '../configure/mailAuth.js';

export const registerUser = async (req, res) => {
    const { name, email ,password} = req.body;    
    if(!name || !email || !password){
        return res.status(400).json({ message: 'Name, email and password are required' });
    }   
    const isUserExist = await User.find({email});
    if(isUserExist.length > 0){
        console.log("User already exists with email:", isUserExist);
        return res.status(400).json({ message: 'User already exists' });
    }
    try {
        const savedUser = await User.create({ name, email, password });
        let emailStatus = 'not_sent';

        try {
            await sendVerificationEmail(
                email,
                'Sample Authentication Email',
                `Hi ${name}, your sample authentication email from ConnestDB DEMO was sent successfully.`
            );
            emailStatus = 'sent';
        } catch (mailError) {
            emailStatus = `failed: ${mailError.message}`;
        }

        res.status(201).json({
            message: 'User created successfully',
            user: savedUser,
            authenticationEmail: emailStatus
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }       
};

export const sendSampleAuthEmail = async (req, res) => {
    const { email, name } = req.body;

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    try {
        await sendVerificationEmail(
            email,
            'Sample Authentication Email',
            `Hi ${name || 'there'}, this is a sample authentication email sent from your ConnestDB DEMO backend.`
        );

        res.status(200).json({ message: 'Sample authentication email sent successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error sending sample authentication email', error: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();    
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });        
    }
};  

export const deleteUser = async (req, res) => {
    const { email } = req.params;          
    try {
        const deletedUser = await User.deleteOne({ email });       
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully', user: deletedUser });
    }   catch (error) {         
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }           
};

export const updateUser = async (req, res) => {
    const { email } = req.params; 
    const { name, password } = req.body;    
    try {
        const updatedUser = await User.findOneAndUpdate({ email }, { name, password }, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }           
        res.status(200).json({ message: 'User updated successfully', user: updatedUser });  
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

