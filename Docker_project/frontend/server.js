const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/submit', async (req, res) => {
  try {
    const { name } = req.body;

    // Send data to Flask backend
    const response = await axios.post('http://backend:5000/process', { name });
    res.json(response.data);
  } catch (error) {
    console.error('Error communicating with backend:', error.message);
    res.status(500).json({ message: 'Error connecting to backend' });
  }
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Frontend running on port 3000');
});

