import express from 'express';
import bcrypt from 'bcrypt';
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;
const router = express.Router();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Make sure .env is correct
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  console.log('📩 Login request received:', email);

  try {
    const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    console.log('🔍 DB Query Result:', userResult.rows);

    if (userResult.rows.length === 0) {
      console.log('❌ No user found for email');
      return res.status(401).json({ message: 'User not found' });
    }

    const user = userResult.rows[0];
    const isValid = await bcrypt.compare(password, user.password_hash);

    console.log('🔐 Password match:', isValid);

    if (!isValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    console.log('✅ Login successful!');
    res.status(200).json({ user: { email: user.email } });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
