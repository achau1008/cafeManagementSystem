
require('dotenv').config();

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRepository = require('./repositories/authRepository');

// Check JWT secret
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 32) {
    throw new Error('Set JWT_SECRET in backend/.env (at least 32 characters)');
}

// REGISTER BUSINESS LOGIC
async function registerUser(data) {
    const { username, phonenumber, email, password } = data || {};

    // 1. Check input
    const allText = [username, phonenumber, email, password]
        .every(v => typeof v === 'string' && v.trim());

    if (!allText) {
        throw new Error('All fields are required');
    }

    if (username.includes('@')) {
        throw new Error('Username cannot contain @');
    }

    if (!email.includes('@')) {
        throw new Error('Invalid email');
    }

    if (
        password.length < 8 ||
        Buffer.byteLength(password) > 72
    ) {
        throw new Error('Password must be 8 to 72 characters');
    }

    // 2. Hash password
    const hash = await bcrypt.hash(password, 12);

    // 3. Save user through repository
    return authRepository.createUser(
        username.trim(),
        phonenumber.trim(),
        email.trim(),
        hash
    );
}

// LOGIN BUSINESS LOGIC
async function loginUser(data) {
    const { username, email, password } = data || {};
    const login = username || email;

    if (
        typeof login !== 'string' ||
        typeof password !== 'string' ||
        !login.trim() ||
        !password
    ) {
        throw new Error('Username/email and password are required');
    }

    // 1. Find user through repository
    const user = authRepository.findUser(login.trim());

    // 2. Compare password
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new Error('Invalid username/email or password');
    }

    // 3. Generate JWT
    const token = jwt.sign(
        {
            username: user.username,
            email: user.email,
            role: user.role
        },
        JWT_SECRET,
        {
            expiresIn: '1h',
            algorithm: 'HS256'
        }
    );

    return token;
}

// Export business logic before loading routes
module.exports = {
    registerUser,
    loginUser
};

// EXPRESS SERVER SETUP
const express = require('express');
const cors = require('cors');

const { requireAuth, requireRole } =
    require('./middleware/authMiddleware');

const app = express();

const PORT = process.env.PORT || 4000;
const FRONTEND_URL =
    process.env.FRONTEND_URL || 'http://localhost:3000';

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

// Authentication routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Protected test routes
app.get('/api/me', requireAuth, (req, res) => {
    res.json({ user: req.user });
});

app.get('/api/admin', requireAuth, requireRole('admin'), (req, res) => {
    res.json({ message: 'Welcome admin' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
