const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const helmet = require('helmet');
const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
dotenv.config();

// Security Middlewares
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());
app.use(cors({ origin: true, credentials: true }));

// Body parser
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));

// Rate Limiter (example: login route)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts, please try again later.'
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'));

// Routes (to be implemented)
// app.use('/auth', require('./routes/auth'));
// app.use('/tasks', require('./routes/tasks'));

// Error handling middleware (to be implemented)
// app.use(require('./middlewares/errorHandler'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
