
const authServer = require('../server');

// REGISTER CONTROLLER
async function registerUser(req, res) {
    try {
        await authServer.registerUser(req.body);

        res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (err) {
        if (
            err.code === 'SQLITE_CONSTRAINT_UNIQUE' ||
            err.message.includes('UNIQUE')
        ) {
            return res.status(409).json({
                message: 'Username or email already exists'
            });
        }

        if (
            err.message.includes('required') ||
            err.message.includes('Invalid') ||
            err.message.includes('Password') ||
            err.message.includes('Username cannot')
        ) {
            return res.status(400).json({
                message: err.message
            });
        }

        console.error(err);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

// LOGIN CONTROLLER
async function loginUser(req, res) {
    try {
        const token = await authServer.loginUser(req.body);

        res.json({
            message: 'Valid',
            token
        });

    } catch (err) {
        if (err.message.includes('required')) {
            return res.status(400).json({
                message: err.message
            });
        }

        if (err.message.startsWith('Invalid')) {
            return res.status(401).json({
                message: err.message
            });
        }

        console.error(err);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
}

module.exports = {
    registerUser,
    loginUser
};
