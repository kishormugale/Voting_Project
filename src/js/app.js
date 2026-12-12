// Import necessary libraries
const Web3 = require('web3');
const contract = require('@truffle/contract');

// Import your contract artifacts
const votingArtifacts = require('../../build/contracts/Voting.json');
var VotingContract = contract(votingArtifacts);

window.App = {
  eventStart: function() { 
    window.ethereum.request({ method: 'eth_requestAccounts' });  // Request user accounts
    VotingContract.setProvider(window.ethereum);
    VotingContract.defaults({ from: window.ethereum.selectedAddress, gas: 6654755 });

    // Load account data
    App.account = window.ethereum.selectedAddress;
    $("#accountAddress").html("Your Account: " + window.ethereum.selectedAddress);

    // Retrieve the JWT token from localStorage or sessionStorage
    const token = localStorage.getItem('jwtToken');  // Assuming the token is stored in localStorage

    // Interact with the smart contract
    VotingContract.deployed().then(function(instance) {
      instance.getCountCandidates().then(function(countCandidates) {
        for (var i = 0; i < countCandidates; i++) {
          instance.getCandidate(i+1).then(function(data) {
            var id = data[0];
            var name = data[1];
            var party = data[2];
            var voteCount = data[3];
            var viewCandidates = `<tr><td><input class="form-check-input" type="radio" name="candidate" value="${id}" id=${id}>${name}</td><td>${party}</td><td>${voteCount}</td></tr>`;
            $("#boxCandidate").append(viewCandidates);
          });
        }

        window.countCandidates = countCandidates;
      });

      instance.checkVote().then(function(voted) {
        if (!voted) {
          $("#voteButton").attr("disabled", false);
        }
      });
    }).catch(function(err) {
      console.error("ERROR! " + err.message);
    });
  },

  vote: function() {    
    var candidateID = $("input[name='candidate']:checked").val();
    if (!candidateID) {
      $("#msg").html("<p>Please vote for a candidate.</p>");
      return;
    }

    // Retrieve the JWT token from localStorage
    const token = localStorage.getItem('jwtToken');  // Assuming the token is stored in localStorage

    // Send the vote to the contract with the Authorization token (Optional for backend verification)
    VotingContract.deployed().then(function(instance) {
      instance.vote(parseInt(candidateID)).then(function(result) {
        $("#voteButton").attr("disabled", true);
        $("#msg").html("<p>Voted</p>");

        // If you need to interact with a backend API (e.g., logging the vote or checking voting status):
        fetch('http://localhost:8080/vote', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,  // Include the JWT token in the Authorization header
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ candidateID: candidateID })
        })
        .then(response => response.json())
        .then(data => {
          console.log('Vote recorded successfully:', data);
        })
        .catch(error => {
          console.error('Error during vote recording:', error);
        });

        // Reload the page after voting
        window.location.reload(1);  // Reload the page after voting
      });
    }).catch(function(err) {
      console.error("ERROR! " + err.message);
    });
  }
};

// Initialize the app and Metamask
window.addEventListener("load", function() {
  if (typeof web3 !== "undefined") {
    window.eth = new Web3(window.ethereum);  // Using Metamask
  } else {
    window.eth = new Web3(new Web3.providers.HttpProvider("http://127.0.0.1:9545"));
  }
  window.App.eventStart();
});
