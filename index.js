const express = require('express');
const axios = require('axios');
const cors = require('cors');  // Enable CORS
const app = express();
const port = 3000;

// Enable CORS for all origins (you can restrict it to specific origins if needed)
app.use(cors());  // Add this line to enable CORS

app.get('/proxy-api', async (req, res) => {
    try {
        const response = await axios.get('http://webinfotechedu.com/gkmicrofoundationapi/BISkin.asmx/Get_User_Location', {
            params: {
                UserId: req.query.UserId,
                TDate: req.query.TDate
            }
        });
        res.json(response.data);  // Send the API response back to the WebView
    } catch (error) {
        res.status(500).send('API request failed');
    }
});

app.listen(port, () => {
    console.log(`Backend proxy server running at http://localhost:${port}`);
});
