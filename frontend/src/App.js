// frontend/src/App.js
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [token, setToken] = useState('');
  const [pair, setPair] = useState('');
  const [wallet, setWallet] = useState('');
  const [tx, setTx] = useState('');
  
  const [honeypot, setHoneypot] = useState(null);
  const [rugpull, setRugpull] = useState(null);
  const [walletRisk, setWalletRisk] = useState(null);
  const [txResult, setTxResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const API = 'http://localhost:3003';

  const checkHoneypot = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/honeypot/check`, { tokenAddress: token });
      setHoneypot(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const checkRugpull = async () => {
    if (!pair) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/rugpull/check`, { pairAddress: pair });
      setRugpull(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const checkWallet = async () => {
    if (!wallet) return;
    setLoading(true);
    try {
      const res = await axios.get(`${API}/api/wallet/risk/${wallet}`);
      setWalletRisk(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const analyzeTx = async () => {
    if (!tx) return;
    setLoading(true);
    try {
      const res = await axios.post(`${API}/api/transaction/analyze`, { txHash: tx });
      setTxResult(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const ResultBox = ({ data, danger, safe, warning }) => {
    if (!data) return null;
    const cls = danger ? 'danger' : safe ? 'safe' : warning ? 'warning' : '';
    return (
      <div className={`result ${cls}`}>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    );
  };

  return (
    <div className="App">
      <header>
        <h1>🛡️ ChainShield</h1>
        <p>Blockchain Security Scanner</p>
      </header>

      <main>
        {loading && <div className="loading">⏳ Scanning...</div>}

        <div className="card">
          <h2>🍯 Honeypot Detector</h2>
          <input placeholder="Token address" value={token} onChange={e => setToken(e.target.value)} />
          <button onClick={checkHoneypot}>Check</button>
          {honeypot && <ResultBox data={honeypot} danger={honeypot.isHoneypot} safe={!honeypot.isHoneypot} />}
        </div>

        <div className="card">
          <h2>💀 Rug Pull Detector</h2>
          <input placeholder="Pair address" value={pair} onChange={e => setPair(e.target.value)} />
          <button onClick={checkRugpull}>Check</button>
          {rugpull && <ResultBox data={rugpull} danger={rugpull.isRugPull} safe={!rugpull.isRugPull} />}
        </div>

        <div className="card">
          <h2>👛 Wallet Risk</h2>
          <input placeholder="Wallet address" value={wallet} onChange={e => setWallet(e.target.value)} />
          <button onClick={checkWallet}>Analyze</button>
          {walletRisk && <ResultBox data={walletRisk} danger={walletRisk.riskLevel === 'HIGH'} warning={walletRisk.riskLevel === 'MEDIUM'} safe={walletRisk.riskLevel === 'LOW'} />}
        </div>

        <div className="card">
          <h2>🔍 Transaction Analyzer</h2>
          <input placeholder="Transaction hash" value={tx} onChange={e => setTx(e.target.value)} />
          <button onClick={analyzeTx}>Analyze</button>
          {txResult && <ResultBox data={txResult} danger={txResult.isSuspicious} safe={!txResult.isSuspicious} />}
        </div>
      </main>
    </div>
  );
}

export default App;