// Enhanced Chatbot functionality for Blockchain Voting System
// Version 2.0 - With expanded knowledge base and smart features

const chatbotData = {
  // Existing topics (enhanced)
  advantages: {
    question: "What are the advantages of blockchain voting?",
    answer: "Blockchain voting offers revolutionary advantages:\n\n• **🔒 Transparency**: All votes recorded on public ledger - anyone can verify\n• **🛡️ Immutability**: Once recorded, votes CANNOT be altered or deleted\n• **🔐 Security**: Military-grade cryptographic algorithms protect your vote\n• **👤 Anonymity**: Your identity stays private while vote integrity is maintained\n• **🌍 Accessibility**: Vote from anywhere with internet - no polling stations needed\n• **💰 Cost-Effective**: Saves millions in infrastructure and personnel costs\n• **⚡ Real-Time Results**: Instant counting - no waiting days for results\n• **📊 Auditability**: Complete audit trail - every vote traceable but anonymous\n• **♿ Inclusive**: Makes voting accessible for disabled and remote voters\n• **🌱 Eco-Friendly**: Paperless voting - saves trees and reduces waste",
    followUp: "Want to know more about security or how to get started?"
  },
  
  secure: {
    question: "How secure is blockchain voting?",
    answer: "Blockchain voting is EXTREMELY secure:\n\n• **🔐 256-bit Encryption**: Bank-level security for every vote\n• **🌐 Decentralization**: No single point of failure - distributed worldwide\n• **📝 Smart Contracts**: Code-enforced rules - no human manipulation possible\n• **✍️ Digital Signatures**: Every transaction cryptographically signed\n• **🤝 Consensus Mechanism**: Multiple validators must agree (51% attack prevention)\n• **🔒 Immutable Records**: Past data cannot be changed - permanent evidence\n• **✅ End-to-End Verification**: You can verify your vote was counted correctly\n• **🚨 Real-time Monitoring**: Any suspicious activity triggers alerts\n• **🛡️ DDoS Protection**: Distributed network resists attacks\n• **🔍 Public Auditability**: Anyone can verify system integrity",
    followUp: "Curious about privacy? Ask me about vote privacy!"
  },
  
  how: {
    question: "How does blockchain voting work?",
    answer: "Here's the complete voting process:\n\n**1. 🔐 Registration & Authentication**\n   - Admin creates voter account\n   - Secure password with bcrypt encryption\n   - JWT token for session management\n\n**2. ✅ Voter Verification**\n   - Login with voter ID and password\n   - System checks eligibility (one vote per person)\n   - MetaMask wallet connection required\n\n**3. 🗳️ Vote Casting**\n   - Browse candidate cards with info\n   - Select your preferred candidate\n   - Review your choice before confirming\n\n**4. ⛓️ Blockchain Recording**\n   - Vote encrypted with your signature\n   - Sent to Ethereum smart contract\n   - MetaMask prompts for transaction approval\n\n**5. 🔄 Network Validation**\n   - Ethereum nodes validate transaction\n   - Consensus mechanism confirms vote\n   - Vote added to permanent blockchain\n\n**6. ✅ Confirmation & Receipt**\n   - Success message displayed\n   - Transaction hash as proof\n   - Vote counted in real-time results\n\n**7. 📊 Transparent Results**\n   - Live vote counting\n   - Results visible to everyone\n   - Your identity remains anonymous",
    followUp: "Need help with MetaMask setup? Just ask!"
  },

  // NEW: Detailed MetaMask guide
  metamask: {
    question: "What is MetaMask and how do I use it?",
    answer: "**MetaMask - Your Digital Voting Wallet**\n\n**What is it?**\n• 🦊 Browser extension crypto wallet\n• 🔑 Stores your Ethereum credentials securely\n• ✍️ Signs transactions to prove it's really you\n• 🆓 100% free to use\n\n**Why is it needed?**\n• Blockchain requires digital signatures\n• Proves you authorized the vote\n• Prevents vote fraud\n• Industry-standard security\n\n**How to setup:**\n1. Visit metamask.io\n2. Click 'Download' for your browser\n3. Install extension\n4. Create new wallet (save recovery phrase!)\n5. Add our network (Localhost 7545)\n6. Import Ganache account\n7. Ready to vote!\n\n**Pro Tips:**\n• 🔐 NEVER share your recovery phrase\n• 💾 Backup your wallet\n• 🔄 Each vote costs tiny gas fee (free on Ganache)\n• ✅ Always verify transaction details before approving",
    followUp: "Having trouble? Ask me 'MetaMask not working' for troubleshooting!"
  },

  // NEW: Troubleshooting section
  trouble: {
    question: "What if something goes wrong?",
    answer: "**Common Issues & Solutions:**\n\n**🔴 MetaMask not connecting:**\n• Check you're on 'Localhost 7545' network\n• Refresh the page\n• Reset account: Settings → Advanced → Reset Account\n\n**🔴 Transaction failed:**\n• Ensure account has ETH balance\n• Check Ganache is running\n• Verify network ID is 1337\n\n**🔴 Already voted error:**\n• System prevents double voting (blockchain rule)\n• One vote per address only\n• This is a security feature!\n\n**🔴 Candidate not appearing:**\n• Admin needs to add candidates first\n• Refresh the page\n• Check voting period is active\n\n**🔴 Database connection error:**\n• Verify MySQL service is running\n• Check Database_API server is active\n• Ensure credentials in .env are correct\n\n**Still need help?** Ask me specific questions!",
    followUp: "What specific error are you facing?"
  },

  // NEW: Vote verification
  verify: {
    question: "How can I verify my vote was counted?",
    answer: "**Vote Verification Process:**\n\n**1. 📱 Transaction Hash**\n   - After voting, you get a unique transaction hash\n   - This is your proof of voting\n   - Save this hash for reference\n\n**2. 🔍 Check Ganache**\n   - Open Ganache application\n   - Go to 'Blocks' tab\n   - Your vote appears as a transaction\n   - View transaction details\n\n**3. 📊 Live Results**\n   - Results page shows real-time counts\n   - Your candidate's vote count increases\n   - Updates instantly after blockchain confirmation\n\n**4. ⛓️ Blockchain Explorer**\n   - Every vote is permanently recorded\n   - Publicly verifiable\n   - Cryptographically secured\n\n**5. 🛡️ Tamper-Proof Evidence**\n   - Hash links to your vote\n   - Any change breaks the chain\n   - Mathematical guarantee of integrity\n\n**Remember:** Your vote is anonymous but verifiable!",
    followUp: "Want to understand blockchain hashing? Ask me!"
  },

  // NEW: Admin features
  admin: {
    question: "What can admins do?",
    answer: "**Admin Dashboard Features:**\n\n**👥 Candidate Management**\n• Add new candidates with name and party\n• View all registered candidates\n• Monitor vote counts in real-time\n• See current election leader\n\n**📅 Election Control**\n• Set voting start date and time\n• Define voting end date and time\n• System automatically enforces periods\n• Prevents voting outside timeframe\n\n**📊 Analytics & Monitoring**\n• Real-time vote counting\n• Total votes cast\n• Current leader with percentage\n• Voting status (active/inactive/ended)\n\n**🔒 Security Controls**\n• All actions logged on blockchain\n• Cannot delete or modify votes\n• Transparent audit trail\n• One admin can't manipulate results\n\n**⚠️ Admin Responsibilities**\n• Add candidates BEFORE voting starts\n• Set realistic voting periods\n• Monitor for technical issues\n• Ensure fair election process\n\n**Note:** Even admins cannot change votes once cast!",
    followUp: "Need to add candidates? Login as admin!"
  },

  // NEW: Technical details
  technical: {
    question: "What are the technical details?",
    answer: "**Technology Stack Deep Dive:**\n\n**⛓️ Blockchain Layer**\n• Ethereum network\n• Solidity 0.5.15 (smart contracts)\n• Truffle framework for development\n• Ganache for local testing\n• Web3.js for blockchain interaction\n\n**🖥️ Backend Architecture**\n• Node.js v18+ runtime\n• Express.js web framework\n• FastAPI (Python) for auth API\n• MySQL 8.0 database\n• JWT for authentication\n• bcrypt for password hashing\n\n**🎨 Frontend Technologies**\n• Modern HTML5/CSS3\n• Vanilla JavaScript (ES6+)\n• Axios for HTTP requests\n• Font Awesome icons\n• Responsive design (mobile-first)\n\n**🔐 Security Measures**\n• 256-bit encryption\n• HTTPS recommended for production\n• CORS protection\n• Rate limiting on auth endpoints\n• Input validation & sanitization\n• SQL injection prevention\n\n**📦 Smart Contract Features**\n• addCandidate() - Add new candidate\n• vote() - Cast a vote\n• checkVote() - Verify if address voted\n• setDates() - Define voting period\n• getDates() - Retrieve voting timeframe\n• getCandidate() - Fetch candidate info",
    followUp: "Want to know about deployment? Ask me!"
  },

  // NEW: Comparison with traditional voting
  compare: {
    question: "How does this compare to traditional voting?",
    answer: "**Blockchain vs Traditional Voting:**\n\n**⏱️ Speed**\n• Traditional: Days to count votes\n• Blockchain: Instant results ✅\n\n**💰 Cost**\n• Traditional: $7-25 per vote (staff, locations, equipment)\n• Blockchain: Pennies per vote ✅\n\n**🔒 Security**\n• Traditional: Paper ballots can be lost/stolen\n• Blockchain: Cryptographically secured ✅\n\n**🌍 Accessibility**\n• Traditional: Must go to polling station\n• Blockchain: Vote from anywhere ✅\n\n**♿ Inclusivity**\n• Traditional: Difficult for disabled voters\n• Blockchain: Fully accessible ✅\n\n**📊 Transparency**\n• Traditional: Limited oversight\n• Blockchain: Fully transparent & auditable ✅\n\n**🔄 Recounts**\n• Traditional: Time-consuming, expensive\n• Blockchain: Instant, automatic ✅\n\n**❌ Fraud Risk**\n• Traditional: Ballot stuffing, manipulation possible\n• Blockchain: Mathematically impossible ✅\n\n**⚡ Turnout**\n• Traditional: Average 50-60%\n• Blockchain: Potential 80%+ (easier access) ✅",
    followUp: "Interested in real-world implementations? Ask me!"
  },

  // NEW: Real-world applications
  realworld: {
    question: "Where is blockchain voting used in real life?",
    answer: "**Real-World Blockchain Voting Examples:**\n\n**🏛️ Government Elections**\n• **Estonia**: E-voting since 2005, exploring blockchain\n• **Switzerland**: Zug city uses blockchain for voting\n• **USA**: West Virginia tested blockchain for military voters\n• **South Korea**: Trials in Seoul for citizen participation\n\n**🏢 Corporate Governance**\n• **NASDAQ**: Blockchain proxy voting for shareholders\n• **Multiple Companies**: Board elections via blockchain\n• **Startups**: Token holder governance\n\n**🎓 Universities**\n• **MIT**: Student government elections\n• **Multiple Universities**: Testing blockchain voting systems\n\n**🌐 Organizations**\n• **UN**: Humanitarian aid voting\n• **Various NGOs**: Member voting\n• **Trade Unions**: Leadership elections\n\n**🏆 Success Stories**\n• **Sierra Leone** (2018): First blockchain-recorded election\n• **Denver, Colorado**: Municipal voting pilot\n• **Japan**: Tsukuba city blockchain voting\n\n**📈 Growing Trend**\n• 20+ countries testing blockchain voting\n• Expected mainstream adoption by 2025-2030\n• Market growing 30% annually",
    followUp: "Want to know about future possibilities? Ask me!"
  },

  // NEW: Future of voting
  future: {
    question: "What is the future of blockchain voting?",
    answer: "**The Future of Voting:**\n\n**🚀 Near Future (2024-2026)**\n• Mobile app voting becomes standard\n• Biometric authentication integration\n• AI-powered fraud detection\n• Quantum-resistant encryption\n• More governments adopt blockchain\n\n**🌟 Mid-term (2027-2030)**\n• National elections on blockchain\n• Universal voter registration systems\n• Real-time global referendum capability\n• Voting from smartwatches/IoT devices\n• AI assistants help voters research candidates\n\n**🌈 Long-term Vision (2030+)**\n• Completely paperless global elections\n• Direct democracy through blockchain\n• Instant policy voting\n• Transparent government decision-making\n• Elimination of voter fraud worldwide\n\n**🔮 Emerging Technologies**\n• **Zero-Knowledge Proofs**: Prove you voted without revealing choice\n• **Homomorphic Encryption**: Count votes without decrypting\n• **Decentralized Identity**: Universal digital ID\n• **Layer 2 Solutions**: Faster, cheaper transactions\n• **Cross-chain Voting**: Multiple blockchains working together\n\n**🌍 Global Impact**\n• Higher voter turnout (estimated +30%)\n• Reduced election costs (save billions)\n• Faster results (minutes instead of days)\n• Increased trust in democracy\n• Greater civic engagement",
    followUp: "Excited about the future? Start using this system now!"
  },

  // NEW: Privacy deep dive
  privacy: {
    question: "How is my privacy protected?",
    answer: "**Privacy Protection Mechanisms:**\n\n**🎭 Anonymous Voting**\n• Your Ethereum address ≠ Your identity\n• Vote linked to wallet, not name\n• No way to trace vote back to you\n• Even admins can't see who voted for whom\n\n**🔐 Encryption Layers**\n• Password: bcrypt hashed (irreversible)\n• JWT tokens: Encrypted session data\n• Blockchain: Cryptographic signatures\n• Database: Credentials stored separately\n\n**🛡️ Zero-Knowledge Proofs**\n• Prove you voted without revealing choice\n• Mathematical privacy guarantee\n• Used in advanced implementations\n\n**📊 What's Public vs Private?**\n**Public:**\n• Total vote counts\n• Candidate names\n• Voting period dates\n• Transaction hashes\n• Blockchain audit trail\n\n**Private:**\n• Your voter ID ✅\n• Your password ✅\n• Who you voted for ✅\n• Your Ethereum address (pseudonymous) ✅\n• Personal information ✅\n\n**🚫 What We DON'T Collect**\n• IP addresses\n• Location data\n• Browsing history\n• Device fingerprints\n• Personal demographics (unless required by law)\n\n**📜 Privacy Laws Compliance**\n• GDPR compliant (Europe)\n• CCPA compliant (California)\n• Right to verify your vote\n• Right to data deletion (after election)\n• Transparent privacy policy",
    followUp: "Concerned about specific privacy aspects? Ask me more!"
  },

  // NEW: Gas fees explanation
  cost: {
    question: "What are gas fees and why do they exist?",
    answer: "**Understanding Gas Fees:**\n\n**💰 What are Gas Fees?**\n• Transaction fees on Ethereum network\n• Paid to miners/validators for processing\n• Measured in 'gwei' (tiny fractions of ETH)\n• Required for ANY blockchain transaction\n\n**🤔 Why Do They Exist?**\n• **Spam Prevention**: Makes spam attacks expensive\n• **Network Priority**: Higher fees = faster processing\n• **Miner Incentive**: Rewards those maintaining network\n• **Resource Management**: Limits unnecessary transactions\n\n**💵 Cost Breakdown**\n• **Vote Transaction**: ~50,000 gas\n• **Current Price**: 20-50 gwei per gas\n• **Total Cost**: $0.10 - $3.00 (varies with network)\n• **In This System**: FREE (Ganache local blockchain)\n\n**📊 Fee Factors**\n• Network congestion (more users = higher fees)\n• Transaction complexity (simple = cheaper)\n• Time of day (off-peak = cheaper)\n• Gas limit you set\n\n**💡 Pro Tips**\n• Vote during off-peak hours for lower fees\n• Set custom gas limits in MetaMask\n• Use Layer 2 solutions (future feature)\n• Gas fees still cheaper than traditional voting!\n\n**🎁 In Production**\n• Organization typically covers gas fees\n• Or minimal fee ($0.50) per vote\n• Still 10-50x cheaper than traditional voting\n• Some systems use gasless transactions",
    followUp: "Want to learn about optimizing gas fees?"
  },

  // NEW: Error messages guide
  errors: {
    question: "What do different error messages mean?",
    answer: "**Common Error Messages Explained:**\n\n**🔴 'Already voted'**\n• Meaning: This address cast a vote already\n• Why: Smart contract prevents double voting\n• Solution: This is by design - secure feature!\n• Note: One vote per Ethereum address\n\n**🔴 'Voting period not active'**\n• Meaning: Election hasn't started or has ended\n• Why: Admin set specific voting timeframe\n• Solution: Check voting dates, wait for start time\n\n**🔴 'Invalid credentials'**\n• Meaning: Wrong voter ID or password\n• Why: Security measure\n• Solution: Double-check credentials, reset if needed\n\n**🔴 'Token expired'**\n• Meaning: Your session timed out (1 hour)\n• Why: Security - prevents hijacked sessions\n• Solution: Login again\n\n**🔴 'MetaMask not detected'**\n• Meaning: Browser can't find MetaMask extension\n• Why: Not installed or disabled\n• Solution: Install MetaMask, enable extension\n\n**🔴 'Transaction rejected'**\n• Meaning: You declined MetaMask signature\n• Why: User cancelled transaction\n• Solution: Click 'Confirm' in MetaMask popup\n\n**🔴 'Insufficient funds'**\n• Meaning: Not enough ETH for gas fees\n• Why: Account balance too low\n• Solution: Add ETH to wallet (not needed in Ganache)\n\n**🔴 'Network mismatch'**\n• Meaning: MetaMask on wrong network\n• Why: Need Localhost 7545\n• Solution: Switch network in MetaMask dropdown\n\n**🔴 'Database connection failed'**\n• Meaning: Can't reach MySQL database\n• Why: Service not running or wrong credentials\n• Solution: Check Database_API server, verify .env file",
    followUp: "Facing a specific error? Tell me which one!"
  },

  // NEW: Best practices
  best_practices: {
    question: "What are the best practices for using this system?",
    answer: "**Best Practices for Secure Voting:**\n\n**🔐 For All Users**\n1. **Strong Passwords**: Use 12+ characters, mix of types\n2. **Secure Connection**: Use HTTPS in production\n3. **Verify URL**: Check you're on correct website\n4. **Logout After**: Always logout when done\n5. **Private Device**: Don't use public computers\n6. **Update Browser**: Keep software current\n7. **Clear Cache**: After sensitive operations\n\n**🦊 MetaMask Security**\n1. **Backup Recovery Phrase**: Write it down, store safely\n2. **Never Share Keys**: Recovery phrase = full access\n3. **Verify Transactions**: Read carefully before approving\n4. **Use Hardware Wallet**: For high-value accounts (optional)\n5. **Lock MetaMask**: When not in use\n6. **Multiple Accounts**: Separate voting from other crypto\n\n**👨‍💼 For Admins**\n1. **Test First**: Run mock election before real one\n2. **Set Realistic Dates**: Allow adequate voting time\n3. **Add Candidates Early**: Before voting starts\n4. **Monitor Regularly**: Check for issues\n5. **Backup Database**: Regular MySQL backups\n6. **Document Everything**: Keep election records\n7. **Communicate Clearly**: Inform voters of dates/process\n\n**🗳️ For Voters**\n1. **Research Candidates**: Make informed decision\n2. **Vote Once**: System enforces this, but be aware\n3. **Save Transaction Hash**: Your proof of voting\n4. **Check Results**: Verify your vote counted\n5. **Report Issues**: Contact admin if problems\n6. **Vote Early**: Don't wait until last minute\n\n**🚫 What NOT to Do**\n• Share your voter ID/password\n• Use public WiFi for voting\n• Install suspicious browser extensions\n• Click unknown links claiming to be voting site\n• Vote under pressure or coercion\n• Ignore MetaMask warnings\n• Use same password across sites",
    followUp: "Need specific security advice? Ask me!"
  },

  // Greeting variations
  greeting: {
    question: "Hello!",
    answer: "👋 Hello! I'm your BlockVote AI Assistant!\n\nI can help you with:\n\n• 🗳️ **Voting Process** - How to cast your vote\n• 🔒 **Security** - Is blockchain voting safe?\n• 🦊 **MetaMask** - Wallet setup and troubleshooting\n• 📊 **Results** - How vote counting works\n• 👨‍💼 **Admin Features** - Managing elections\n• 🌍 **Real-World Use** - Where it's being used\n• 🔮 **Future Tech** - What's coming next\n• ❓ **Troubleshooting** - Fix common issues\n• 💡 **Best Practices** - Pro tips for secure voting\n\n**Quick Start:**\nType your question or click any quick button below!\n\n**Popular questions:**\n- 'How do I vote?'\n- 'Is my vote private?'\n- 'What if something goes wrong?'\n- 'Show me best practices'\n\nWhat would you like to know? 😊",
    followUp: "Pick a topic or ask anything!"
  }
};

// Enhanced keyword matching with more intelligence
const enhancedProcessQuery = (query) => {
  const lowerQuery = query.toLowerCase();
  
  // Greeting detection
  if (lowerQuery.match(/^(hi|hello|hey|good morning|good evening|greetings)/)) {
    return chatbotData.greeting;
  }
  
  // Help or capabilities
  if (lowerQuery.includes('help') || lowerQuery.includes('what can you do') || lowerQuery.includes('capabilities')) {
    return chatbotData.greeting;
  }
  
  // Admin features
  if (lowerQuery.includes('admin') || lowerQuery.includes('manage') || lowerQuery.includes('dashboard')) {
    return chatbotData.admin;
  }
  
  // Troubleshooting
  if (lowerQuery.includes('error') || lowerQuery.includes('problem') || lowerQuery.includes('not working') || 
      lowerQuery.includes('issue') || lowerQuery.includes('fix') || lowerQuery.includes('trouble')) {
    return chatbotData.trouble;
  }
  
  // Error messages
  if (lowerQuery.includes('already voted') || lowerQuery.includes('error message') || lowerQuery.includes('what does')) {
    return chatbotData.errors;
  }
  
  // Vote verification
  if (lowerQuery.includes('verify') || lowerQuery.includes('check') || lowerQuery.includes('confirm') || lowerQuery.includes('proof')) {
    return chatbotData.verify;
  }
  
  // Best practices
  if (lowerQuery.includes('best practice') || lowerQuery.includes('tip') || lowerQuery.includes('recommend') || 
      lowerQuery.includes('should i') || lowerQuery.includes('advice')) {
    return chatbotData.best_practices;
  }
  
  // Privacy
  if (lowerQuery.includes('private') || lowerQuery.includes('privacy') || lowerQuery.includes('anonymous') || 
      lowerQuery.includes('track') || lowerQuery.includes('identity')) {
    return chatbotData.privacy;
  }
  
  // Gas fees / cost
  if (lowerQuery.includes('cost') || lowerQuery.includes('fee') || lowerQuery.includes('gas') || 
      lowerQuery.includes('price') || lowerQuery.includes('expensive')) {
    return chatbotData.cost;
  }
  
  // Comparison
  if (lowerQuery.includes('compar') || lowerQuery.includes('tradition') || lowerQuery.includes('vs') || 
      lowerQuery.includes('difference') || lowerQuery.includes('better')) {
    return chatbotData.compare;
  }
  
  // Real world
  if (lowerQuery.includes('real world') || lowerQuery.includes('example') || lowerQuery.includes('used where') || 
      lowerQuery.includes('countries') || lowerQuery.includes('actual')) {
    return chatbotData.realworld;
  }
  
  // Future
  if (lowerQuery.includes('future') || lowerQuery.includes('upcoming') || lowerQuery.includes('next') || 
      lowerQuery.includes('trend') || lowerQuery.includes('evolution')) {
    return chatbotData.future;
  }
  
  // Technical details
  if (lowerQuery.includes('technical') || lowerQuery.includes('technology') || lowerQuery.includes('tech stack') || 
      lowerQuery.includes('how it built') || lowerQuery.includes('code')) {
    return chatbotData.technical;
  }
  
  // Existing keywords
  if (lowerQuery.includes('advantage') || lowerQuery.includes('benefit') || lowerQuery.includes('why blockchain')) {
    return chatbotData.advantages;
  }
  
  if (lowerQuery.includes('secure') || lowerQuery.includes('safe') || lowerQuery.includes('security')) {
    return chatbotData.secure;
  }
  
  if (lowerQuery.includes('how') || lowerQuery.includes('work') || lowerQuery.includes('process') || lowerQuery.includes('vote')) {
    return chatbotData.how;
  }
  
  if (lowerQuery.includes('metamask') || lowerQuery.includes('wallet') || lowerQuery.includes('setup')) {
    return chatbotData.metamask;
  }
  
  if (lowerQuery.includes('tamper') || lowerQuery.includes('change') || lowerQuery.includes('alter') || lowerQuery.includes('fraud')) {
    return chatbotData.advantages; // Covers tamper-proof nature
  }
  
  // Default fallback
  return {
    question: query,
    answer: "🤔 Hmm, I'm not sure about that specific question, but I can help with:\n\n**📚 Main Topics:**\n• How to vote\n• Security & Privacy\n• MetaMask setup\n• Troubleshooting errors\n• Admin features\n• Best practices\n• Real-world applications\n• Future of voting\n• Gas fees explained\n• Vote verification\n• Technical details\n• Blockchain vs traditional voting\n\n**💡 Try asking:**\n• 'How do I vote?'\n• 'Is my vote secure?'\n• 'What if MetaMask doesn't work?'\n• 'Show me best practices'\n• 'Tell me about real-world use'\n• 'What's the future of voting?'\n\nWhat would you like to know? 😊",
    followUp: "Pick any topic from the list above!"
  };
};

// DOM Elements
const chatToggle = document.getElementById('chatbotToggle');
const chatWindow = document.getElementById('chatbotWindow');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

// Enhanced toggle with animation
function toggleChat() {
  chatWindow.classList.toggle('active');
  if (chatWindow.classList.contains('active')) {
    chatInput.focus();
    // Add entrance animation
    chatWindow.style.animation = 'slideUp 0.3s ease-out';
  }
}

chatToggle?.addEventListener('click', toggleChat);
closeChat?.addEventListener('click', toggleChat);

// Enhanced message display with typing animation
function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
  messageDiv.style.opacity = '0';
  
  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'message-avatar';
  avatarDiv.innerHTML = `<i class="fas fa-${isUser ? 'user' : 'robot'}"></i>`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  
  // Format text with enhanced styling
  const formattedText = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/• /g, '<br>• ')
    .replace(/(\d+\.)/g, '<br><strong>$1</strong>'); // Number lists
  
  contentDiv.innerHTML = `<p>${formattedText}</p>`;
  
  messageDiv.appendChild(avatarDiv);
  messageDiv.appendChild(contentDiv);
  chatMessages.appendChild(messageDiv);
  
  // Fade in animation
  setTimeout(() => {
    messageDiv.style.transition = 'opacity 0.3s';
    messageDiv.style.opacity = '1';
  }, 10);
  
  // Scroll to bottom smoothly
  chatMessages.scrollTo({
    top: chatMessages.scrollHeight,
    behavior: 'smooth'
  });
}

// Enhanced user input handling
function handleUserInput() {
  const query = chatInput.value.trim();
  if (!query) return;
  
  // Add user message
  addMessage(query, true);
  chatInput.value = '';
  
  // Show typing indicator
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'typing-indicator';
  typingIndicator.innerHTML = '<span></span><span></span><span></span>';
  chatMessages.appendChild(typingIndicator);
  
  // Simulate thinking delay
  setTimeout(() => {
    typingIndicator.remove();
    const response = enhancedProcessQuery(query);
    addMessage(response.answer);
    
    // Add follow-up suggestion if exists
    if (response.followUp) {
      setTimeout(() => {
        const followUpDiv = document.createElement('div');
        followUpDiv.className = 'follow-up-suggestion';
        followUpDiv.innerHTML = `<small>💡 ${response.followUp}</small>`;
        chatMessages.appendChild(followUpDiv);
      }, 500);
    }
  }, 800);
}

// Event listeners
chatSend?.addEventListener('click', handleUserInput);
chatInput?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleUserInput();
  }
});

// Quick question buttons with enhanced topics
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('quick-btn')) {
    const question = e.target.dataset.question;
    
    const questionMap = {
      'advantages': 'What are the advantages of blockchain voting?',
      'secure': 'How secure is blockchain voting?',
      'how': 'How does blockchain voting work?',
      'metamask': 'How do I setup MetaMask?',
      'trouble': 'What if something goes wrong?',
      'verify': 'How do I verify my vote?',
      'admin': 'What can admins do?',
      'privacy': 'Is my vote private?',
      'compare': 'How does this compare to traditional voting?',
      'future': 'What is the future of blockchain voting?',
      'best': 'Show me best practices'
    };
    
    const fullQuestion = questionMap[question] || question;
    chatInput.value = fullQuestion;
    handleUserInput();
  }
});

// Welcome message enhancement
window.addEventListener('load', () => {
  setTimeout(() => {
    const badge = document.querySelector('.chat-badge');
    if (badge) {
      badge.style.animation = 'pulse 1.5s infinite';
    }
  }, 2000);
});

console.log('🤖 Enhanced BlockVote Chatbot v2.0 initialized!');
console.log('📚 Knowledge base expanded with 15+ topics');
console.log('🎯 Smart keyword matching enabled');
console.log('✨ Ready to assist voters!');
