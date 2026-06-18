# 🛡️ ChainShield

Blockchain Security Monitoring Platform

---

## What it does

ChainShield is a security dashboard that helps you detect blockchain threats:

| Tool | What it checks |
|------|----------------|
| 🍯 Honeypot Detector | Can you actually sell this token? |
| 💀 Rug Pull Scanner | Is this liquidity pool safe? |
| 👛 Wallet Risk Score | Has this wallet been flagged before? |
| 🔍 Transaction Analyzer | Is this transaction suspicious? |

---

## Why I built this

I wanted to understand how blockchain security tools work under the hood. Most people just use third-party scanners – I wanted to build one myself. This project helped me learn:

- How honeypot detection works (simulate buy + sell)
- What makes a rug pull (low liquidity, high holder concentration)
- How to analyze wallet risk (transaction history, flagged interactions)

---

## Tech stack

| Layer | What I used |
|-------|-------------|
| Frontend | React + Axios |
| Backend | Node.js + Express |
| Security Logic | Mock data (ready for real blockchain integration) |
| Blockchain | viem (planned) |

---

## Quick start

```bash
# Clone the repo
git clone https://github.com/Khushuuu009/chainshield.git
cd chainshield

# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd frontend
npm install
npm start
