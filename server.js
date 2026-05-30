const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.post('/api/create-web-call', async (req, res) => {
  try {
    const response = await fetch('https://api.retellai.com/v2/create-web-call', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer key_63…6221`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ agent_id: 'agent_3f3c271c4814e6f07278f7db49' }),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
