require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
connectDB();


const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
// Built-in middleware
app.use(express.json());
// Security middleware
app.use(cors());
app.use(helmet());



// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50 });
app.use(limiter);

// Static file handling
app.use('/uploads', express.static('uploads'));
app.use(express.static('public'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);


// 404
app.use((req,res,next)=>{
    res.status(404).json({message:"Route not found"});
});

// Error Handler
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 4000;
app.listen(PORT,()=>console.log(`Server running on port http://localhost:${PORT}`));