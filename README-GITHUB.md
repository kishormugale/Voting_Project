# 🗳️ Decentralized Voting System using Ethereum Blockchain

A secure, transparent, and tamper-proof voting system built on Ethereum blockchain technology with a modern, user-friendly interface and AI-powered chatbot assistant.

![Blockchain Voting](https://img.shields.io/badge/Blockchain-Ethereum-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Node](https://img.shields.io/badge/Node.js-v18+-brightgreen)
![Python](https://img.shields.io/badge/Python-3.9+-blue)

## ✨ Features

### 🔐 Security & Authentication
- **JWT Authentication** - Secure token-based user authentication
- **bcrypt Password Hashing** - Industry-standard password encryption
- **Smart Contract Validation** - Blockchain-level vote verification
- **One Vote Per Address** - Prevents double voting

### 🎨 Modern UI/UX
- **Gradient Design** - Beautiful purple-blue gradient theme
- **Card-Based Layout** - Modern candidate selection interface
- **Real-time Results** - Live vote counting with animated progress bars
- **Responsive Design** - Works perfectly on mobile and desktop
- **Smooth Animations** - Professional transitions and effects

### 🤖 AI Chatbot Assistant
- **Smart Q&A** - Answers questions about blockchain voting
- **Quick Buttons** - Instant access to common questions
- **Always Available** - Floating chatbot on all pages
- **Topics Covered**:
  - Blockchain voting advantages
  - Security features
  - How the system works
  - MetaMask usage
  - Privacy concerns
  - Gas fees explanation

### ⛓️ Blockchain Features
- **Ethereum Smart Contracts** - Immutable vote recording
- **Truffle Framework** - Professional contract development
- **Ganache Integration** - Local blockchain testing
- **MetaMask Support** - Browser wallet integration
- **Transparent Results** - Publicly verifiable votes

### 👥 Role-Based Access
- **Admin Dashboard**
  - Add/manage candidates
  - Set voting periods
  - Monitor results in real-time
  - View election statistics
- **Voter Interface**
  - Browse candidates
  - Cast secure votes
  - View live results
  - Access chatbot help

---

## 🚀 Quick Start

### Prerequisites

```bash
Node.js v18+
Python 3.9+
MySQL 8.0+
Ganache (Ethereum blockchain)
MetaMask (Browser extension)
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/kishormugale/Voting_Project.git
cd Voting_Project
```

2. **Install Node dependencies**
```bash
npm install
```

3. **Install Python dependencies**
```bash
pip install fastapi uvicorn mysql-connector-python pydantic python-dotenv PyJWT bcrypt
```

4. **Install Truffle globally**
```bash
npm install -g truffle
```

5. **Install Browserify globally**
```bash
npm install -g browserify
```

### Database Setup

1. **Create MySQL database**
```sql
CREATE DATABASE voter_db;
USE voter_db;

CREATE TABLE voters (
    voter_id VARCHAR(36) PRIMARY KEY NOT NULL,
    role ENUM('admin', 'user') NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Add sample users (passwords are hashed)
INSERT INTO voters (voter_id, role, password) VALUES 
('admin-001', 'admin', '$2b$10$0Ur8yldCz6ApYas7GM.Ei.EZuCQ/nnMgkICfCLH2MMzG3i/w/.OkW'),
('user-001', 'user', '$2b$10$Rc2BXWAWWyswfUhL6VvE3OWgy4egetoSVoTQEKH0Pstd3pwyC9D92');
```

2. **Configure environment variables**

Create `Database_API/.env`:
```env
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_HOST=localhost
MYSQL_DB="voter_db"
SECRET_KEY="your_secret_key_here"
```

Create `.env` in root:
```env
SECRET_KEY="your_secret_key_here"
```

### Ganache Setup

1. Download and install [Ganache](https://trufflesuite.com/ganache/)
2. Create a new workspace named "development"
3. Add `truffle-config.js` to the workspace
4. Configure:
   - Server: `127.0.0.1`
   - Port: `7545`
   - Network ID: `1337`
5. Keep Ganache running

### MetaMask Setup

1. Install [MetaMask](https://metamask.io/download/) browser extension
2. Create a new wallet
3. Add custom network:
   - **Network Name**: Localhost 7545
   - **RPC URL**: http://127.0.0.1:7545
   - **Chain ID**: 1337
   - **Currency**: ETH
4. Import accounts from Ganache using private keys

---

## 🏃‍♂️ Running the Project

### Terminal 1 - Database API
```bash
cd Database_API
uvicorn main:app --reload --host 127.0.0.1
```

### Terminal 2 - Build & Deploy
```bash
browserify ./src/js/app.js -o ./src/dist/app.bundle.js
truffle compile
truffle migrate --reset
```

### Terminal 3 - Web Server
```bash
node index.js
```

### Access the Application
```
http://localhost:8081
```

---

## 🔑 Default Login Credentials

| User ID | Password | Role |
|---------|----------|------|
| admin-001 | admin123 | Admin |
| user-001 | user123 | Voter |

---

## 📂 Project Structure

```
Voting_Project/
├── contracts/              # Solidity smart contracts
│   └── Voting.sol         # Main voting contract
├── Database_API/          # FastAPI backend
│   ├── main.py           # API endpoints
│   └── .env              # Database configuration
├── src/
│   ├── css/              # Stylesheets
│   │   ├── login.css    # Login page styles
│   │   ├── index.css    # Voting page styles
│   │   └── admin.css    # Admin dashboard styles
│   ├── html/             # Frontend pages
│   │   ├── login.html   # Login page
│   │   ├── index.html   # Voting page
│   │   └── admin.html   # Admin dashboard
│   └── js/               # JavaScript
│       ├── app.js       # Smart contract interaction
│       ├── login.js     # Login logic
│       ├── voting.js    # Voting page logic
│       └── chatbot.js   # AI chatbot
├── migrations/           # Truffle migrations
├── build/               # Compiled contracts
├── index.js            # Express server
├── truffle-config.js   # Truffle configuration
└── package.json        # Dependencies
```

---

## 🛠️ Technology Stack

### Blockchain
- **Ethereum** - Decentralized blockchain platform
- **Solidity 0.5.15** - Smart contract language
- **Truffle** - Development framework
- **Ganache** - Local blockchain
- **Web3.js** - Ethereum JavaScript API

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **FastAPI** - Python API framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Frontend
- **HTML5/CSS3** - Structure and styling
- **JavaScript (ES6+)** - Client-side logic
- **Axios** - HTTP client
- **Font Awesome** - Icons

### Tools
- **MetaMask** - Ethereum wallet
- **Browserify** - JavaScript bundler
- **Git** - Version control

---

## 🎨 UI Screenshots

### Login Page
Modern gradient design with security features showcase and AI chatbot.

### Voting Page
Card-based candidate selection with real-time results and animated progress bars.

### Admin Dashboard
Comprehensive management interface with live statistics and election controls.

---

## 🤖 Chatbot Features

The AI-powered chatbot can answer questions about:

- **Blockchain Advantages** - Why blockchain is better for voting
- **Security** - How votes are protected
- **Process** - Step-by-step voting flow
- **MetaMask** - Wallet setup and usage
- **Privacy** - Anonymous voting mechanisms
- **Technology** - System architecture
- **Gas Fees** - Transaction costs

---

## 🔒 Security Features

✅ **Cryptographic Encryption** - All votes encrypted  
✅ **Smart Contract Validation** - Automated rules enforcement  
✅ **JWT Authentication** - Secure session management  
✅ **bcrypt Hashing** - Protected passwords  
✅ **One Vote Per User** - Blockchain-level prevention  
✅ **Immutable Records** - Cannot be altered  
✅ **Transparent Audit Trail** - Publicly verifiable  

---

## 📊 Key Benefits

| Traditional Voting | Blockchain Voting |
|-------------------|-------------------|
| Centralized | Decentralized |
| Vulnerable to tampering | Tamper-proof |
| Slow counting | Instant results |
| Limited transparency | Fully transparent |
| High infrastructure cost | Cost-effective |
| Location-dependent | Vote from anywhere |
| Manual verification | Automated verification |

---

## 🧪 Testing

### Run Tests
```bash
truffle test
```

### Test Coverage
- Smart contract functionality
- Authentication flows
- Vote casting
- Result calculations
- Admin operations

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Kishor Mugale**
- GitHub: [@kishormugale](https://github.com/kishormugale)

---

## 🙏 Acknowledgments

- Ethereum Foundation for blockchain technology
- Truffle Suite for development tools
- MetaMask for wallet integration
- FastAPI for modern API framework
- Font Awesome for icons

---

## 📞 Support

For issues, questions, or suggestions:
- Open an [Issue](https://github.com/kishormugale/Voting_Project/issues)
- Email: your-email@example.com

---

## 🗺️ Roadmap

- [ ] Deploy to Ethereum testnet (Sepolia/Goerli)
- [ ] Add candidate photos
- [ ] Email notifications
- [ ] Vote verification receipts
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Advanced analytics dashboard
- [ ] Integration with real AI for chatbot

---

## ⭐ Star this project

If you find this project useful, please consider giving it a star!

---

**Made with ❤️ using Blockchain Technology**
