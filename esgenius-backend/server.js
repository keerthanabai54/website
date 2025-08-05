// server.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import contactRoute from './routes/contact.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());
app.use('/api/contact', contactRoute); // For payment/contact form

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
