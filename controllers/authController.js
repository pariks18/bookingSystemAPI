import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';


//function to generate JWT token
const generateToken = (userId, role) => 
    {
    return jwt.sign({id:userId, role:role}, process.env.JWT_SECRET, {expiresIn: '1h'});
    }


//controller for user registration
const registerUser = async (req, res) => {

    try 
    {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields.' });
    }
    //checking if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: 'Email already in use.' });
    }
    //creating new user
    const newUser = await User.create({
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
    });

    console.log('New user created:', newUser);

    res.status(201).json({ message: 'User registered successfully', user: newUser });
   
}

    catch (error) 
    {
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

//controller for login user
const loginUser = async (req, res) => {

    try
    {
    const { email, password } = req.body;
    
    if (!email || !password) {  
        return res.status(400).json({ message: 'Please provide email and password.' });
    }
    //checking if user exists
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password.' });
    }
    //checking password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid email or password.' });
    }
    console.log('User logged in:', user);

    res.json 
    ({
        //generating token
        token: generateToken(user._id, user.role),
        user:{
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
             }
    })
}
catch (error)
{
    console.error('Error logging in user:', error);
    res.status(500).json({ message: 'Server error' });
}
};

export { registerUser, loginUser };