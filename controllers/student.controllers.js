import student from '../models/Student.model.js';

export const createStudent = async (req, res) => {  
    const { name, age, grade } = req.body;
    if (!name || !age || !grade) {
        return res.status(400).json({ message: 'Name, age and grade are required' });
    }   
    try {
        const savedStudent = await student.create({ name, age, grade });
        res.status(201).json({ message: 'Student created successfully', student: savedStudent });
    } catch (error) {
        res.status(500).json({ message: 'Error creating student', error: error.message });
    }
};

export const getAllStudents = async (req, res) => {
    try {
        const students = await student.find();    
        res.status(200).json(students);
    }
        catch (error) {
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
};

