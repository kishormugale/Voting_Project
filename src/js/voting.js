// Voting page functionality
const enableDebug = true;
const log = (...args) => enableDebug && console.log('[Voting]', ...args);

// Authentication check
const token = localStorage.getItem('jwtToken');
if (!token) {
  log('No JWT token found, redirecting to login');
  window.location.href = '/';
}
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

// Verify token validity
axios.get('/validate-token')
  .catch(error => {
    log('Token validation failed:', error);
    localStorage.removeItem('jwtToken');
    window.location.href = '/';
  });

// Voting state
let selectedCandidateId = null;
let candidates = [];
let hasVoted = false;
let votingActive = true;

// Logout function
function logout() {
  localStorage.removeItem('jwtToken');
  window.location.href = '/';
}

// Close modal
function closeModal() {
  document.getElementById('successModal').style.display = 'none';
}

// Show success modal
function showSuccessModal() {
  document.getElementById('successModal').style.display = 'flex';
  setTimeout(closeModal, 3000);
}

// Show message
function showMessage(text, type = 'info') {
  const msgContainer = document.getElementById('msg');
  msgContainer.className = `message-container ${type}`;
  msgContainer.innerHTML = `
    <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
    ${text}
  `;
  msgContainer.style.display = 'block';
}

// Select candidate
function selectCandidate(candidateId) {
  if (hasVoted) {
    showMessage('You have already voted!', 'error');
    return;
  }

  if (!votingActive) {
    showMessage('Voting period has ended!', 'error');
    return;
  }

  log('Candidate selected:', candidateId);
  selectedCandidateId = candidateId;
  
  // Update UI
  document.querySelectorAll('.candidate-card').forEach(card => {
    card.classList.remove('selected');
  });
  document.querySelector(`[data-candidate-id="${candidateId}"]`).classList.add('selected');
  
  document.getElementById('voteButton').disabled = false;
}

// Cast vote
function castVote() {
  if (hasVoted) {
    showMessage('You have already voted!', 'error');
    return;
  }

  if (!votingActive) {
    showMessage('Voting period has ended!', 'error');
    return;
  }

  const voteButton = document.getElementById('voteButton');
  voteButton.disabled = true;
  voteButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
  
  log('Attempting to vote for candidate:', selectedCandidateId);
  
  axios.post('/vote', { candidateId: selectedCandidateId }, {
    headers: {
      'Content-Type': 'application/json'
    }
  })
  .then(response => {
    if (response.data.success) {
      showSuccessModal();
      hasVoted = true;
      selectedCandidateId = null;
      
      // Disable all candidate cards
      document.querySelectorAll('.candidate-card').forEach(card => {
        card.classList.remove('selected');
        card.style.pointerEvents = 'none';
        card.style.opacity = '0.6';
      });
      
      voteButton.style.display = 'none';
      showMessage('✅ Your vote has been recorded on the blockchain!', 'success');
      
      loadCandidates();
    }
  })
  .catch(error => {
    let message = 'Voting failed: ';
    if (error.response) {
      if (error.response.status === 409) {
        message = 'You have already voted!';
        hasVoted = true;
        checkVotedStatus(); // Refresh UI
      } else {
        message += error.response.data.message || 'Unknown error';
      }
    } else {
      message += error.message;
    }
    showMessage(message, 'error');
  })
  .finally(() => {
    voteButton.disabled = false;
    voteButton.innerHTML = '<i class="fas fa-check-circle"></i> Confirm Vote';
  });
}

// Check if user has already voted
function checkVotedStatus() {
  axios.get('/check-voted')
    .then(response => {
      hasVoted = response.data.hasVoted;
      
      if (hasVoted) {
        document.getElementById('voteButton').style.display = 'none';
        document.querySelectorAll('.candidate-card').forEach(card => {
          card.style.pointerEvents = 'none';
          card.style.opacity = '0.6';
        });
        showMessage('✅ You have already cast your vote. Thank you for participating!', 'success');
      }
    })
    .catch(error => {
      log('Error checking vote status:', error);
    });
}

// Check voting status (active/ended)
function checkVotingStatus() {
  axios.get('/get-voting-dates')
    .then(response => {
      if (response.data.dates) {
        const now = new Date();
        const start = new Date(response.data.dates.start_date);
        const end = new Date(response.data.dates.end_date);
        
        votingActive = now >= start && now <= end;
        
        if (!votingActive) {
          if (now < start) {
            showMessage('⏳ Voting has not started yet. Please check back later.', 'warning');
          } else {
            showMessage('🔒 Voting period has ended. Results are final.', 'warning');
          }
          
          document.getElementById('voteButton').style.display = 'none';
          document.querySelectorAll('.candidate-card').forEach(card => {
            card.style.pointerEvents = 'none';
            card.style.opacity = '0.6';
          });
        }
      }
    })
    .catch(error => {
      log('Error checking voting status:', error);
    });
}

// Load candidates
function loadCandidates() {
  log('Loading candidates...');
  axios.get('/get-candidates')
    .then(response => {
      candidates = response.data.candidates;
      displayCandidates(candidates);
      displayResults(candidates);
    })
    .catch(error => {
      log('Failed to load candidates:', error);
      showMessage('Failed to load candidates', 'error');
    });
}

// Display candidates as cards
function displayCandidates(candidates) {
  const container = document.getElementById('candidateCards');
  container.innerHTML = '';
  
  if (candidates.length === 0) {
    container.innerHTML = '<p class="no-candidates">No candidates available yet. Admin needs to add candidates.</p>';
    return;
  }
  
  candidates.forEach(candidate => {
    const card = document.createElement('div');
    card.className = 'candidate-card';
    card.dataset.candidateId = candidate.id;
    card.onclick = () => selectCandidate(candidate.id);
    
    // Apply disabled state if already voted or voting inactive
    if (hasVoted || !votingActive) {
      card.style.pointerEvents = 'none';
      card.style.opacity = '0.6';
    }
    
    card.innerHTML = `
      <div class="candidate-icon">
        <i class="fas fa-user-tie"></i>
      </div>
      <h3>${candidate.name}</h3>
      <p class="party"><i class="fas fa-flag"></i> ${candidate.party}</p>
      <div class="vote-count">
        <i class="fas fa-chart-line"></i>
        <span>${candidate.total_votes} votes</span>
      </div>
      <div class="select-indicator">
        <i class="fas fa-check-circle"></i> Selected
      </div>
    `;
    
    container.appendChild(card);
  });
}

// Display results
function displayResults(candidates) {
  const container = document.getElementById('resultsChart');
  container.innerHTML = '';
  
  if (candidates.length === 0) {
    container.innerHTML = '<p>No results yet</p>';
    return;
  }
  
  const totalVotes = candidates.reduce((sum, c) => sum + c.total_votes, 0);
  
  // Sort by votes descending
  const sortedCandidates = [...candidates].sort((a, b) => b.total_votes - a.total_votes);
  
  sortedCandidates.forEach((candidate, index) => {
    const percentage = totalVotes > 0 ? (candidate.total_votes / totalVotes * 100).toFixed(1) : 0;
    
    const resultBar = document.createElement('div');
    resultBar.className = 'result-bar';
    if (index === 0 && candidate.total_votes > 0) {
      resultBar.classList.add('leading');
    }
    
    resultBar.innerHTML = `
      <div class="result-info">
        <span class="candidate-name">
          ${index === 0 && candidate.total_votes > 0 ? '👑 ' : ''}
          ${candidate.name}
        </span>
        <span class="vote-stats">${candidate.total_votes} votes (${percentage}%)</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${percentage}%"></div>
      </div>
    `;
    
    container.appendChild(resultBar);
  });
}

// Load account info
function loadAccountInfo() {
  axios.get('/get-account')
    .then(response => {
      const address = response.data.address || 'Not connected';
      const shortAddress = address.length > 10 
        ? `${address.slice(0, 6)}...${address.slice(-4)}`
        : address;
      document.getElementById('accountAddress').textContent = shortAddress;
      document.getElementById('userName').textContent = response.data.voterId || 'Voter';
    })
    .catch(error => {
      log('Account info error:', error);
      document.getElementById('accountAddress').textContent = 'Not connected';
    });
}

// Load voting dates
function loadVotingDates() {
  axios.get('/get-voting-dates')
    .then(response => {
      if (response.data.dates) {
        const start = new Date(response.data.dates.start_date).toLocaleString();
        const end = new Date(response.data.dates.end_date).toLocaleString();
        document.getElementById('dates').textContent = `${start} - ${end}`;
      } else {
        document.getElementById('dates').textContent = 'Not set yet';
      }
    })
    .catch(error => {
      log('Failed to load dates:', error);
      document.getElementById('dates').textContent = 'Loading...';
    });
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  log('Initializing voting page...');
  
  // Setup vote button
  document.getElementById('voteButton').addEventListener('click', castVote);
  
  // Load data
  checkVotedStatus();
  checkVotingStatus();
  loadCandidates();
  loadAccountInfo();
  loadVotingDates();
  
  // Auto-refresh every 10 seconds
  setInterval(() => {
    loadCandidates();
    checkVotingStatus();
  }, 10000);
  
  log('Initialization complete');
});
