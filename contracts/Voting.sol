
pragma solidity ^0.5.15;
pragma experimental ABIEncoderV2;

contract Voting {
    struct Candidate {
        uint id;
        string name;
        string party; 
        uint voteCount;
        bool isActive;
    }

    mapping (uint => Candidate) public candidates;
    mapping (address => bool) public voters;
    mapping (uint => uint) private candidateIndexMap; // Maps candidate ID to array index
    uint[] private candidateIds; // Track all candidate IDs

    
    uint public countCandidates;
    uint256 public votingEnd;
    uint256 public votingStart;
    bool public votingActive;
    address public admin;


    constructor() public {
        admin = msg.sender;
        votingActive = false;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    function addCandidate(string memory name, string memory party) public onlyAdmin returns(uint) {
        countCandidates++;
        candidates[countCandidates] = Candidate(countCandidates, name, party, 0, true);
        candidateIds.push(countCandidates);
        candidateIndexMap[countCandidates] = candidateIds.length - 1;
        return countCandidates;
    }

    function removeCandidate(uint candidateID) public onlyAdmin returns(bool) {
        require(candidateID > 0 && candidateID <= countCandidates, "Invalid candidate ID");
        require(candidates[candidateID].isActive, "Candidate already removed");
        
        candidates[candidateID].isActive = false;
        return true;
    }

    function getAllCandidates() public view returns(uint[] memory, string[] memory, string[] memory, uint[] memory, bool[] memory) {
        uint activeCount = 0;
        
        // Count active candidates
        for(uint i = 0; i < candidateIds.length; i++) {
            if(candidates[candidateIds[i]].isActive) {
                activeCount++;
            }
        }

        uint[] memory ids = new uint[](activeCount);
        string[] memory names = new string[](activeCount);
        string[] memory parties = new string[](activeCount);
        uint[] memory votes = new uint[](activeCount);
        bool[] memory activeStatus = new bool[](activeCount);

        uint index = 0;
        for(uint i = 0; i < candidateIds.length; i++) {
            uint candidateId = candidateIds[i];
            if(candidates[candidateId].isActive) {
                ids[index] = candidates[candidateId].id;
                names[index] = candidates[candidateId].name;
                parties[index] = candidates[candidateId].party;
                votes[index] = candidates[candidateId].voteCount;
                activeStatus[index] = candidates[candidateId].isActive;
                index++;
            }
        }

        return (ids, names, parties, votes, activeStatus);
    }
   
    function vote(uint candidateID) public {
        require(votingActive, "Voting is not active");
        require((votingStart <= now) && (votingEnd > now), "Outside voting period");
        require(candidateID > 0 && candidateID <= countCandidates, "Invalid candidate");
        require(candidates[candidateID].isActive, "Candidate is not active");
        require(!voters[msg.sender], "Already voted");
              
        voters[msg.sender] = true;
        candidates[candidateID].voteCount++;
    }
    
    function checkVote() public view returns(bool){
        return voters[msg.sender];
    }
       
    function getCountCandidates() public view returns(uint) {
        return countCandidates;
    }

    function getCandidate(uint candidateID) public view returns (uint, string memory, string memory, uint, bool) {
        Candidate memory c = candidates[candidateID];
        return (c.id, c.name, c.party, c.voteCount, c.isActive);
    }

    function setDates(uint256 _startDate, uint256 _endDate) public onlyAdmin {
        require(_endDate > _startDate, "End date must be after start date");
        votingEnd = _endDate;
        votingStart = _startDate;
        
        // Automatically activate voting if start date is now or in the past
        if(_startDate <= now) {
            votingActive = true;
        }
    }

    function getDates() public view returns (uint256, uint256) {
        return (votingStart, votingEnd);
    }

    function endVotingNow() public onlyAdmin {
        votingActive = false;
        votingEnd = now;
    }

    function startVotingNow() public onlyAdmin {
        votingActive = true;
        votingStart = now;
    }

    function isVotingActive() public view returns(bool) {
        if(!votingActive) return false;
        if(votingStart == 0 || votingEnd == 0) return false;
        return (votingStart <= now) && (votingEnd > now);
    }

    function getVotingStatus() public view returns(bool active, uint256 start, uint256 end, uint totalCandidates, uint totalVotes) {
        uint totalVoteCount = 0;
        for(uint i = 1; i <= countCandidates; i++) {
            if(candidates[i].isActive) {
                totalVoteCount += candidates[i].voteCount;
            }
        }
        return (votingActive && isVotingActive(), votingStart, votingEnd, countCandidates, totalVoteCount);
    }
}
