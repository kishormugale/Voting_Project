// Chatbot functionality for Blockchain Voting System

const chatbotData = {
  advantages: {
    question: "What are the advantages of blockchain voting?",
    answer: "Blockchain voting offers several key advantages:\n\n• **Transparency**: All votes are recorded on a public ledger that anyone can verify\n• **Immutability**: Once recorded, votes cannot be altered or deleted\n• **Security**: Cryptographic algorithms protect against tampering and hacking\n• **Anonymity**: Voter identity is protected while maintaining vote integrity\n• **Accessibility**: Vote from anywhere with internet access\n• **Cost-Effective**: Reduces infrastructure and personnel costs\n• **Real-Time Results**: Instant counting without manual processes\n• **Auditability**: Complete audit trail for verification"
  },
  secure: {
    question: "How secure is blockchain voting?",
    answer: "Blockchain voting is highly secure due to:\n\n• **Cryptographic Encryption**: Each vote is encrypted using advanced algorithms\n• **Decentralization**: No single point of failure - distributed across multiple nodes\n• **Smart Contracts**: Automated rules prevent unauthorized actions\n• **Digital Signatures**: Each transaction is signed and verifiable\n• **Consensus Mechanism**: Multiple validators must agree on each transaction\n• **Immutable Records**: Historical data cannot be changed retroactively\n• **End-to-End Verification**: Voters can verify their vote was counted correctly"
  },
  how: {
    question: "How does blockchain voting work?",
    answer: "Here's how our system works:\n\n1. **Authentication**: Voter logs in with secure credentials\n2. **Verification**: System verifies voter eligibility\n3. **Vote Casting**: Voter selects candidate and confirms\n4. **Blockchain Recording**: Vote is encrypted and added to blockchain\n5. **MetaMask Signing**: Transaction is signed via MetaMask wallet\n6. **Network Validation**: Ethereum network validates the transaction\n7. **Confirmation**: Vote is permanently recorded\n8. **Transparency**: Results are viewable but voter identity remains private"
  },
  metamask: {
    question: "What is MetaMask and why do I need it?",
    answer: "MetaMask is a cryptocurrency wallet that enables blockchain interactions:\n\n• **Digital Wallet**: Stores your Ethereum account credentials\n• **Transaction Signing**: Signs your vote to prove authenticity\n• **Security Layer**: Adds an extra layer of verification\n• **Browser Extension**: Easy to install and use\n• **Free to Use**: No cost for basic functionality\n• **Industry Standard**: Widely trusted in blockchain applications"
  },
  tamperproof: {
    question: "Can votes be tampered with?",
    answer: "No, votes cannot be tampered with because:\n\n• **Hash Functions**: Each block has a unique cryptographic hash\n• **Chain Linkage**: Blocks are linked - changing one breaks the chain\n• **Distributed Ledger**: Multiple copies exist across the network\n• **Consensus Required**: Majority agreement needed for any change\n• **Mathematical Security**: Breaking encryption is computationally infeasible\n• **Transparent Verification**: Anyone can audit the blockchain\n• **Real-Time Monitoring**: Any tampering attempt is immediately detected"
  },
  privacy: {
    question: "Is my vote private?",
    answer: "Yes, your privacy is protected:\n\n• **Anonymous Addresses**: Your Ethereum address doesn't reveal identity\n• **Encrypted Data**: Vote details are cryptographically secured\n• **Pseudonymous**: Transactions are linked to addresses, not names\n• **Zero-Knowledge Proofs**: Prove you voted without revealing your choice\n• **Secure Database**: Personal info stored separately from blockchain\n• **No Tracking**: Impossible to trace specific votes to individuals"
  },
  cost: {
    question: "Are there any costs involved?",
    answer: "Gas fees explained:\n\n• **Transaction Fees**: Small fee (gas) paid to Ethereum network\n• **Why Fees?**: Compensates miners/validators for processing\n• **Typical Cost**: Usually a few cents to a few dollars\n• **In This Demo**: Using Ganache (local blockchain) - FREE!\n• **Production Systems**: Fees depend on network congestion\n• **Cost-Benefit**: Still cheaper than traditional voting infrastructure"
  },
  technology: {
    question: "What technology powers this system?",
    answer: "Our tech stack includes:\n\n• **Ethereum Blockchain**: Decentralized ledger for vote storage\n• **Solidity**: Smart contract programming language\n• **Truffle**: Development framework for Ethereum\n• **Web3.js**: JavaScript library for blockchain interaction\n• **MetaMask**: Wallet for transaction signing\n• **Node.js & Express**: Backend server\n• **FastAPI**: Authentication API\n• **MySQL**: User credential storage\n• **Ganache**: Local blockchain for development"
  }
};

// DOM Elements
const chatToggle = document.getElementById('chatbotToggle');
const chatWindow = document.getElementById('chatbotWindow');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

// Toggle chatbot
function toggleChat() {
  chatWindow.classList.toggle('active');
  if (chatWindow.classList.contains('active')) {
    chatInput.focus();
  }
}

chatToggle.addEventListener('click', toggleChat);
closeChat.addEventListener('click', toggleChat);

// Add message to chat
function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
  
  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'message-avatar';
  avatarDiv.innerHTML = `<i class="fas fa-${isUser ? 'user' : 'robot'}"></i>`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  
  // Format text with line breaks and bold
  const formattedText = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/• /g, '<br>• ');
  
  contentDiv.innerHTML = `<p>${formattedText}</p>`;
  
  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  
  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Process user query
function processQuery(query) {
  const lowerQuery = query.toLowerCase();
  
  // Check for keywords
  if (lowerQuery.includes('advantage') || lowerQuery.includes('benefit') || lowerQuery.includes('why')) {
    return chatbotData.advantages;
  } else if (lowerQuery.includes('secure') || lowerQuery.includes('safe') || lowerQuery.includes('security')) {
    return chatbotData.secure;
  } else if (lowerQuery.includes('how') || lowerQuery.includes('work') || lowerQuery.includes('process')) {
    return chatbotData.how;
  } else if (lowerQuery.includes('metamask') || lowerQuery.includes('wallet')) {
    return chatbotData.metamask;
  } else if (lowerQuery.includes('tamper') || lowerQuery.includes('change') || lowerQuery.includes('alter')) {
    return chatbotData.tamperproof;
  } else if (lowerQuery.includes('private') || lowerQuery.includes('privacy') || lowerQuery.includes('anonymous')) {
    return chatbotData.privacy;
  } else if (lowerQuery.includes('cost') || lowerQuery.includes('fee') || lowerQuery.includes('gas')) {
    return chatbotData.cost;
  } else if (lowerQuery.includes('technology') || lowerQuery.includes('tech') || lowerQuery.includes('build')) {
    return chatbotData.technology;
  } else if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
    return {
      question: query,
      answer: "Hello! I'm here to help you understand blockchain voting. You can ask me about:\n• Advantages of blockchain voting\n• Security features\n• How the system works\n• Privacy concerns\n• Technology stack\n\nWhat would you like to know?"
    };
  } else {
    return {
      question: query,
      answer: "Great question! Here's what I can help you with:\n\n• **Advantages**: Why blockchain voting is better\n• **Security**: How we protect your vote\n• **Process**: How the system works\n• **MetaMask**: What it is and why you need it\n• **Privacy**: How we keep your vote anonymous\n• **Technology**: What powers this system\n\nTry asking about any of these topics!"
    };
  }
}

// Handle user input
function handleUserInput() {
  const query = chatInput.value.trim();
  if (!query) return;
  
  // Add user message
  addMessage(query, true);
  chatInput.value = '';
  
  // Show typing indicator
  setTimeout(() => {
    const response = processQuery(query);
    addMessage(response.answer);
  }, 500);
}

// Send button click
chatSend.addEventListener('click', handleUserInput);

// Enter key press
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleUserInput();
  }
});

// Quick question buttons
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('quick-btn')) {
    const question = e.target.dataset.question;
    const data = chatbotData[question];
    
    if (data) {
      addMessage(data.question, true);
      setTimeout(() => {
        addMessage(data.answer);
      }, 500);
    }
  }
});

// Add welcome animation
setTimeout(() => {
  const badge = document.querySelector('.chat-badge');
  if (badge) {
    badge.style.animation = 'pulse 1.5s infinite';
  }
}, 2000);

console.log('BlockVote Chatbot initialized! 🤖');
