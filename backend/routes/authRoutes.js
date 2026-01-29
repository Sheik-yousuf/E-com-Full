// const express = require('express');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const router = express.Router();

// // SIGNUP
// router.post('/signup', async (req, res) => {
//   const { name, email, password } = req.body;

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const user = new User({
//     name,
//     email,
//     password: hashedPassword
//   });

//   await user.save();
//   res.json({ message: 'User registered successfully' });
// });

// // LOGIN (email + password)
// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ message: 'User not found' });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

//   const token = jwt.sign({ id: user._id }, 'secretkey', { expiresIn: '7d' });

//   res.json({
//     token,
//     user: {
//       id: user._id,
//       email: user.email,
//       name: user.name
//     }
//   });
// });

// router.get('/count', async (req, res) => {
//   const count = await User.countDocuments();
//   res.json({ totalUser: count });
// });


// module.exports = router;



// const express = require('express');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// const router = express.Router();

// // SIGNUP
// router.post('/signup', async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ 
//         message: 'User already exists with this email' 
//       });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = new User({
//       name,
//       email,
//       password: hashedPassword
//     });

//     await user.save();
//     res.json({ 
//       message: 'User registered successfully',
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email
//       }
//     });
//   } catch (error) {
//     console.error('Signup error:', error);
//     res.status(500).json({ 
//       message: 'Error registering user',
//       error: error.message 
//     });
//   }
// });

// // LOGIN (email + password)
// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: 'User not found' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: 'Invalid password' });
//     }

//     const token = jwt.sign({ 
//       id: user._id,
//       email: user.email
//     }, process.env.JWT_SECRET || 'secretkey', { 
//       expiresIn: '7d' 
//     });

//     res.json({
//       token,
//       user: {
//         id: user._id,
//         email: user.email,
//         name: user.name
//       }
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ 
//       message: 'Error logging in',
//       error: error.message 
//     });
//   }
// });

// // GET user count
// router.get('/count', async (req, res) => {
//   try {
//     const count = await User.countDocuments();
//     res.json({ totalUser: count });
//   } catch (error) {
//     console.error('Count error:', error);
//     res.status(500).json({ 
//       message: 'Error getting user count',
//       error: error.message 
//     });
//   }
// });

// module.exports = router;


const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// SIGNUP
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ 
        message: 'Please provide all required fields' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User already exists with this email' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();
    
    // Generate token
    const token = jwt.sign(
      { 
        id: user._id,
        email: user.email 
      }, 
      process.env.JWT_SECRET || 'my_super_secret_key_123', 
      { 
        expiresIn: '7d' 
      }
    );

    res.json({ 
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      message: 'Error registering user',
      error: error.message 
    });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ 
        message: 'Please provide email and password' 
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    // Generate token
    const token = jwt.sign(
      { 
        id: user._id,
        email: user.email 
      }, 
      process.env.JWT_SECRET || 'my_super_secret_key_123', 
      { 
        expiresIn: '7d' 
      }
    );

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Error logging in',
      error: error.message 
    });
  }
});

// GET user count
router.get('/count', async (req, res) => {
  try {
    const count = await User.countDocuments();
    res.json({ totalUser: count });
  } catch (error) {
    console.error('Count error:', error);
    res.status(500).json({ 
      message: 'Error getting user count',
      error: error.message 
    });
  }
});

module.exports = router;