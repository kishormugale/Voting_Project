# 🚀 How to Run - Blockchain Voting System

## Quick Start Commands

### Terminal 1 - Database API
```powershell
cd Database_API
uvicorn main:app --reload --host 127.0.0.1
```
✅ Keep running

### Terminal 2 - Build & Deploy
```powershell
browserify ./src/js/app.js -o ./src/dist/app.bundle.js
truffle compile
truffle migrate --reset
```
✅ Can close after completion

### Terminal 3 - Web Server
```powershell
node index.js
```
✅ Keep running

### Browser
```
http://localhost:8081
```

---

## Login Credentials

| User | Password | Role |
|------|----------|------|
| admin-001 | admin123 | Admin |
| user-001 | user123 | Voter |
| user-002 | user456 | Voter |
| user-003 | voter789 | Voter |

---

## Features

✨ **Modern UI** with purple gradient theme  
🤖 **AI Chatbot** - Ask about blockchain voting  
🔒 **Secure** - JWT + bcrypt authentication  
⛓️ **Blockchain** - Ethereum smart contracts  
📊 **Real-time** - Live voting results  
📱 **Responsive** - Works on mobile  

---

## Troubleshooting

**Port already in use:**
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 8081).OwningProcess | Stop-Process -Force
```

**Ganache not running:**
- Open Ganache app
- Load "development" workspace
- Ensure port 7545

**Browser cache:**
- Press `Ctrl + Shift + R`

---

## Project Structure

```
Root Files:
  index.js          - Main server
  package.json      - Dependencies
  truffle-config.js - Blockchain config
  README.md         - Documentation

Directories:
  src/              - Frontend (HTML/CSS/JS)
  contracts/        - Smart contracts
  Database_API/     - Backend API
  build/            - Compiled contracts
  migrations/       - Deployment scripts
```

---

**That's it! Simple and clean.** 🎉
