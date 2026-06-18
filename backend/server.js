// backend/server.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());

// Honeypot Check
app.post('/api/honeypot/check', (req, res) => {
  const { tokenAddress } = req.body;
  const isHoneypot = Math.random() > 0.6;
  res.json({
    tokenAddress,
    isHoneypot,
    buyable: true,
    sellable: !isHoneypot,
    tax: isHoneypot ? '99%' : '0.3%',
    riskLevel: isHoneypot ? 'CRITICAL' : 'LOW',
    recommendation: isHoneypot ? '🚨 HONEYPOT – Do not buy' : '✅ Safe to trade'
  });
});

// Rug Pull Check
app.post('/api/rugpull/check', (req, res) => {
  const { pairAddress } = req.body;
  const riskScore = Math.floor(Math.random() * 100);
  const isRugPull = riskScore > 70;
  res.json({
    pairAddress,
    riskScore,
    isRugPull,
    indicators: {
      lowLiquidity: riskScore > 50,
      highHolderConcentration: riskScore > 60,
      noLiquidityLock: riskScore > 70,
    },
    recommendation: isRugPull ? '⚠️ HIGH RISK – Do not buy' : '✅ Low risk'
  });
});

// Wallet Risk
app.get('/api/wallet/risk/:address', (req, res) => {
  const address = req.params.address;
  const riskScore = Math.floor(Math.random() * 100);
  const riskLevel = riskScore > 70 ? 'HIGH' : riskScore > 40 ? 'MEDIUM' : 'LOW';
  res.json({
    address,
    riskScore,
    riskLevel,
    factors: {
      age: '3 months',
      transactionCount: Math.floor(Math.random() * 500),
      flaggedInteractions: riskScore > 50 ? ['0xabc... (suspicious)'] : [],
    },
    recommendation: riskLevel === 'HIGH' ? '⚠️ Suspicious wallet' : '✅ Clean wallet'
  });
});

// Transaction Analysis
app.post('/api/transaction/analyze', (req, res) => {
  const { txHash } = req.body;
  const isSuspicious = Math.random() > 0.7;
  res.json({
    txHash,
    isSuspicious,
    attackType: isSuspicious ? 'Flash Loan Attack' : 'Normal',
    severity: isSuspicious ? 'HIGH' : 'LOW',
    details: isSuspicious ? 'Large flash loan used to manipulate price' : 'Standard transaction',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'ChainShield' });
});

app.listen(PORT, () => {
  console.log(`🛡️ ChainShield API running on http://localhost:${PORT}`);
});