const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateUserId = require('../utils/generateUserId');


const register = async (req, res) => {
  const { username, email, password } = req.body;


  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Please provide username, email, and password.' });
  }

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format.' });
  }

 
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  try {
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists.' });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

   const userId = await generateUserId(); 
    const user = new User({userId, username, email, password: hashedPassword });
    await user.save();

    
    const userResponse = {
      UserID:userId,
      username: user.username,
      email: user.email,
    };

    res.status(201).json({ message: "User Registered Successfully", user: userResponse });

  } catch (err) {
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};



const login = async (req, res) => {
  const { email, password } = req.body;

 
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide both email and password.' });
  }

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  try {
  
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'User not found.' }); 
    }


    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }


    const token = jwt.sign({ id: user._id, userId: user.userId  }, process.env.JWT_SECRET);
   res.json({ message: 'Login successful', token });

  } catch (err) {
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};
module.exports = { register, login };
