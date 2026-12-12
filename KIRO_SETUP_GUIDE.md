# 🚀 AUTOMATED SETUP GUIDE FOR KIRO

**Instructions for Kiro AI:** Read this file and execute all steps to set up and run the Decentralized Voting System.

---

## PROJECT OVERVIEW
This is a **Decentralized Voting System** built with:
- **Frontend**: HTML/CSS/JavaScript
- **Backend**: Node.js + Express
- **Database**: MySQL + FastAPI (Python)
- **Blockchain**: Ethereum (Truffle + Ganache + Web3.js)
- **Authentication**: JWT + MetaMask

**Default Ports:**
- Node.js Server: `8080`
- Database API: `8000`
- Ganache Blockchain: `7545`
- MySQL Database: `3306`

---

## 📋 PREREQUISITES TO VERIFY/INSTALL

### 1. Node.js (v18.14.0 or higher)
```powershell
node --version
npm --version
```
**If not installed:** Download from https://nodejs.org/

### 2. Python (v3.9 or higher)
```powershell
python --version
pip --version
```
**If not installed:** Download from https://www.python.org/downloads/

### 3. MySQL Server
```powershell
mysql --version
```
**If not installed:** 
- Download MySQL Community Server: https://dev.mysql.com/downloads/mysql/
- Or use MySQL Workbench installer
- **Important**: Remember the root password you set during installation!

### 4. Ganache (Ethereum Blockchain Simulator)
**Download from:** https://trufflesuite.com/ganache/
- Install the desktop application
- Create a new workspace named `development`
- In Truffle Projects section, add this project's `truffle-config.js`
- Ensure RPC Server is: `HTTP://127.0.0.1:7545`

### 5. MetaMask Browser Extension
**Download from:** https://metamask.io/download/
- Install for Chrome/Firefox/Brave
- Create a wallet or import existing one
- **Important**: You'll import accounts from Ganache later

---

## 🗄️ DATABASE SETUP

### Step 1: Update Database Credentials
**File:** `Database_API/.env`

Update with your MySQL credentials:
```env
MYSQL_USER=root
MYSQL_PASSWORD=YOUR_MYSQL_ROOT_PASSWORD
MYSQL_HOST=localhost
MYSQL_DB=voter_db
SECRET_KEY="d2b861a623b1d0e89f7c91c313bce1db34fbce8356ca80cf38b72e4c5a832ed5f0fa7136ef0ed5c32641308daa88c29c108d85835afcf37e5385c8e2c4cacee6"
```

### Step 2: Create Database and Table
```sql
-- Connect to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE voter_db;

-- Use the database
USE voter_db;

-- Create voters table
CREATE TABLE voters (
    voter_id VARCHAR(36) PRIMARY KEY NOT NULL,
    role ENUM('admin', 'user') NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Insert sample admin user (password: admin123)
-- You'll need to generate bcrypt hash for real passwords
INSERT INTO voters (voter_id, role, password) VALUES 
('admin', 'admin', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');

-- Exit MySQL
EXIT;
```

**Note:** Generate proper bcrypt password hashes using the project's generateHash.js

---

## 📦 INSTALL DEPENDENCIES

### Node.js Dependencies
```powershell
npm install
```

**Key packages:**
- express, web3, @truffle/contract
- jsonwebtoken, bcryptjs, cookie-parser
- axios, cors, dotenv, ethers

### Python Dependencies
```powershell
cd Database_API
pip install fastapi uvicorn mysql-connector-python pydantic python-dotenv PyJWT
cd ..
```

### Truffle (Ethereum Development Framework)
```powershell
npm install -g truffle
```

### Browserify (Bundle JavaScript)
```powershell
npm install -g browserify
```

---

## ⛓️ BLOCKCHAIN SETUP

### Step 1: Start Ganache
1. Open Ganache application
2. Open the `development` workspace
3. Verify it's running on `HTTP://127.0.0.1:7545`
4. Note down the available accounts and their private keys

### Step 2: Import Ganache Accounts to MetaMask
1. Open MetaMask extension
2. Click account icon → Import Account
3. Copy a private key from Ganache
4. Paste in MetaMask and import
5. Repeat for 2-3 accounts (admin + voters)

### Step 3: Add Local Network to MetaMask
1. MetaMask → Networks → Add Network → Add network manually
2. Enter details:
   - **Network Name**: Localhost 7545
   - **RPC URL**: http://localhost:7545
   - **Chain ID**: 1337
   - **Currency Symbol**: ETH
3. Save and switch to this network

### Step 4: Compile Smart Contracts
```powershell
truffle console
# Inside truffle console:
compile
# Then exit:
.exit
```

### Step 5: Bundle JavaScript Files
```powershell
browserify ./src/js/app.js -o ./src/dist/app.bundle.js
browserify ./src/js/login.js -o ./src/dist/login.bundle.js
```

---

## 🚀 RUNNING THE APPLICATION

You need **3 terminals running simultaneously**:

### Terminal 1: Database API (Python FastAPI)
```powershell
cd Database_API
python -m uvicorn main:app --reload --host 127.0.0.1
```
**Expected output:** Server running on `http://127.0.0.1:8000`

### Terminal 2: Node.js Backend Server
```powershell
# From project root
node index.js
```
**Expected output:** Server running on `http://localhost:8080`

### Terminal 3: Deploy Smart Contracts
```powershell
# From project root (run this AFTER Terminal 1 & 2 are running)
truffle migrate
```
**Expected output:** Contracts deployed successfully with addresses

---

## ✅ VERIFICATION STEPS

### 1. Check all services are running:
```powershell
# Check port 8000 (Database API)
netstat -ano | findstr ":8000"

# Check port 8080 (Node.js)
netstat -ano | findstr ":8080"

# Check port 7545 (Ganache)
netstat -ano | findstr ":7545"
```

### 2. Access the application:
- **Login Page**: http://localhost:8080/login.html
- **Admin Panel**: http://localhost:8080/admin.html (after admin login)
- **Voter Page**: http://localhost:8080/index.html (after voter login)

### 3. Test MetaMask Connection:
- Open the application
- MetaMask should prompt to connect
- Approve the connection

### 4. Test Database API:
```powershell
curl http://127.0.0.1:8000/docs
```
Should show FastAPI documentation

---

## 🐛 TROUBLESHOOTING

### Issue: MySQL connection failed
**Solution:**
- Verify MySQL service is running: `net start MySQL80` (or your MySQL service name)
- Check credentials in `Database_API/.env`
- Test connection: `mysql -u root -p`

### Issue: Ganache not connecting
**Solution:**
- Ensure Ganache is running on port 7545
- Check `truffle-config.js` has correct port
- Restart Ganache workspace

### Issue: MetaMask not connecting
**Solution:**
- Ensure MetaMask is on "Localhost 7545" network
- Clear MetaMask activity data: Settings → Advanced → Clear activity
- Refresh the page

### Issue: Contracts not deploying
**Solution:**
- Delete `build/` folder
- Run `truffle compile` again
- Run `truffle migrate --reset`

### Issue: Port already in use
**Solution:**
```powershell
# Find process using port 8080
netstat -ano | findstr ":8080"
# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

---

## 📁 KEY FILES REFERENCE

- **Smart Contracts**: `contracts/Voting.sol`
- **Backend Server**: `index.js`
- **Database API**: `Database_API/main.py`
- **Frontend HTML**: `src/html/`
- **Frontend JS**: `src/js/`
- **Config**: `truffle-config.js`
- **Environment**: `.env` and `Database_API/.env`

---

## 🔐 DEFAULT CREDENTIALS

You need to set up users in the MySQL `voters` table.

**Example:**
- **Admin**: voter_id = 'admin', role = 'admin'
- **User**: voter_id = 'user1', role = 'user'

**Generate password hashes using:**
```javascript
node generateHash.js
```

---

## 📝 EXECUTION CHECKLIST FOR KIRO

**When Kiro reads this file on the new laptop, execute these steps:**

1. ✅ Verify Node.js installation (`node --version`)
2. ✅ Verify Python installation (`python --version`)
3. ✅ Verify MySQL installation (`mysql --version`)
4. ✅ Prompt user to install Ganache if not done
5. ✅ Prompt user to install MetaMask if not done
6. ✅ Check if `Database_API/.env` has MySQL credentials updated
7. ✅ Run `npm install` to install Node dependencies
8. ✅ Run `pip install -r requirements.txt` for Python (or manual install)
9. ✅ Prompt user to create MySQL database and table
10. ✅ Run `browserify` commands to bundle JavaScript
11. ✅ Prompt user to start Ganache
12. ✅ Prompt user to configure MetaMask
13. ✅ Start Database API in background (`uvicorn` command)
14. ✅ Start Node.js server in background (`node index.js`)
15. ✅ Run `truffle migrate` to deploy contracts
16. ✅ Verify all services are running
17. ✅ Open `http://localhost:8080` in browser
18. ✅ Provide final status report

---

## 🎯 SUCCESS CRITERIA

The project is successfully running when:
- ✅ Ganache shows deployed contracts
- ✅ Database API responds at http://127.0.0.1:8000/docs
- ✅ Node.js server responds at http://localhost:8080
- ✅ Login page loads without errors
- ✅ MetaMask connects successfully
- ✅ No console errors in browser

---

## 📞 SUPPORT

If issues persist:
1. Check the original README.md
2. Watch the demo video: https://www.youtube.com/watch?v=a5CJ70D2P-E
3. Review project report for architecture details

---

**🤖 Kiro Instructions:** 
When you read this file on the new laptop, execute all verification steps, install missing dependencies, guide the user through manual steps (Ganache, MetaMask), and automate everything else. Use the troubleshooting section if errors occur. Report progress at each step.
