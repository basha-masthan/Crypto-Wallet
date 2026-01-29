const express = require('express');
const cors = require('cors');
const { generateMultiChainWallet } = require('./generator');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/generate-wallet', async (req, res) => {
    try {
        const walletData = await generateMultiChainWallet();
        res.json(walletData);
    } catch (error) {
        console.error("Error generating wallet:", error);
        res.status(500).json({ error: "Failed to generate wallet" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
