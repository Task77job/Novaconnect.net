import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mock Users data (in production, use database)
const users: Record<string, any> = {};

// User Registration endpoint
app.post('/api/auth/register', (req, res) => {
    try {
        const { email, password, firstName, lastName } = req.body;

        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        if (users[email]) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const userId = uuidv4();
        users[email] = {
            id: userId,
            email,
            password: Buffer.from(password).toString('base64'), // In production, use bcrypt
            firstName,
            lastName,
            balance: 0,
            totalEarnings: 0,
            createdAt: new Date(),
        };

        res.status(201).json({
            success: true,
            user: {
                id: userId,
                email,
                firstName,
                lastName,
            },
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// User Login endpoint
app.post('/api/auth/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Missing credentials' });
        }

        const user = users[email];
        if (!user || user.password !== Buffer.from(password).toString('base64')) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({
            success: true,
            token: `jwt_token_${user.id}`, // In production, use JWT
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
            },
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
    try {
        const { id } = req.params;
        const user = Object.values(users).find((u: any) => u.id === id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            balance: user.balance,
            totalEarnings: user.totalEarnings,
            createdAt: user.createdAt,
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Mock Tasks data
const tasks: Record<string, any> = {
    [uuidv4()]: {
        id: uuidv4(),
        title: 'Complete Survey',
        description: 'Answer questions about your shopping habits',
        reward: 5.00,
        category: 'survey',
        timeEstimate: 15,
        status: 'active',
    },
    [uuidv4()]: {
        id: uuidv4(),
        title: 'Watch Video',
        description: 'Watch a 2-minute promotional video',
        reward: 2.50,
        category: 'video',
        timeEstimate: 5,
        status: 'active',
    },
};

// Get available tasks
app.get('/api/tasks', (req, res) => {
    try {
        res.json({
            success: true,
            tasks: Object.values(tasks),
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Complete task
app.post('/api/tasks/:id/complete', (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.body;

        const task = Object.values(tasks).find((t: any) => t.id === id);

        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }

        const user = Object.values(users).find((u: any) => u.id === userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.balance += task.reward;
        user.totalEarnings += task.reward;

        res.json({
            success: true,
            message: `Earned $${task.reward.toFixed(2)}`,
            newBalance: user.balance,
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get user earnings
app.get('/api/users/:id/earnings', (req, res) => {
    try {
        const { id } = req.params;
        const user = Object.values(users).find((u: any) => u.id === id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({
            balance: user.balance,
            totalEarnings: user.totalEarnings,
            pendingWithdrawals: 0,
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API available at http://localhost:${PORT}/api`);
});
