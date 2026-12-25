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

// Select candidate
function selectCandidate(candidateId) {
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
      selectedCandidateId = null;
      document.querySelectorAll('.candidate-card').forEach(card => {
        card.classList.remove('selected');
      });
      loadCandidates();
    }
  })
  .catch(error => {
    let message = 'Voting failed: ';
    if (error.response) {
      message += error.response.data.message || 'Unknown error';
    } else {
      message += error.message;
    }
    alert(message);
  })
  .finally(() => {
    voteButton.disabled = false;
    voteButton.innerHTML = '<i class="fas fa-check-circle"></i> Confirm Vote';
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
      alert('Failed to load candidates');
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
  
  candidates.forEach(candidate => {
    const percentage = totalVotes > 0 ? (candidate.total_votes / totalVotes * 100).toFixed(1) : 0;
    
    const resultBar = document.createElement('div');
    resultBar.className = 'result-bar';
    resultBar.innerHTML = `
      <div class="result-info">
        <span class="candidate-name">${candidate.name}</span>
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
  loadCandidates();
  loadAccountInfo();
  loadVotingDates();
  
  // Auto-refresh every 10 seconds
  setInterval(() => {
    loadCandidates();
  }, 10000);
  
  log('Initialization complete');
});
