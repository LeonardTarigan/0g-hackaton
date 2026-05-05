export const MOCK_CODE = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SecurityVault
 * @dev A mock contract containing several critical vulnerabilities for testing.
 * Disclaimer: DO NOT USE IN PRODUCTION.
 */

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract LiquidityVault {
    mapping(address => uint256) public userBalances;
    mapping(address => uint256) public lastDepositTime;
    
    address public owner;
    IERC20 public rewardsToken;
    
    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    constructor(address _rewardsToken) {
        owner = msg.sender;
        rewardsToken = IERC20(_rewardsToken);
    }

    // --- VULNERABLE DEPOSIT ---
    function deposit(uint256 _amount) public {
        require(_amount > 0, "Cannot deposit 0");
        
        // Vulnerability: No check if transfer actually succeeded
        rewardsToken.transferFrom(msg.sender, address(this), _amount);
        
        userBalances[msg.sender] += _amount;
        lastDepositTime[msg.sender] = block.timestamp;
        
        emit Deposited(msg.sender, _amount);
    }

    // --- CRITICAL VULNERABILITY: REENTRANCY ---
    function withdraw(uint256 _amount) public {
        uint256 balance = userBalances[msg.sender];
        require(balance >= _amount, "Insufficient balance");

        // Vulnerability: Low-level call before state update (Reentrancy)
        (bool success, ) = msg.sender.call{value: _amount}("");
        require(success, "Transfer failed");

        userBalances[msg.sender] -= _amount;
        
        emit Withdrawn(msg.sender, _amount);
    }

    // --- CRITICAL VULNERABILITY: ACCESS CONTROL ---
    // Dev intended this to be used only by the owner during migration
    function migrateVault(address _newVault) public {
        // Missing onlyOwner modifier!
        uint256 totalAssets = rewardsToken.balanceOf(address(this));
        rewardsToken.transfer(_newVault, totalAssets);
    }

    // --- LOGIC ERROR: LOCK EXPLOIT ---
    function claimYield() public {
        // Vulnerability: Logic depends on block.timestamp which can be manipulated
        // or lead to locking funds if the calculation overflows/underflows elsewhere
        uint256 timeHeld = block.timestamp - lastDepositTime[msg.sender];
        uint256 reward = (userBalances[msg.sender] * timeHeld) / 1 days;
        
        rewardsToken.transfer(msg.sender, reward);
    }

    // --- CENTRALIZATION RISK ---
    function sweep(address _token) public {
        require(msg.sender == owner, "Not owner");
        // Allows owner to drain any token including the rewardsToken
        uint256 amount = IERC20(_token).balanceOf(address(this));
        IERC20(_token).transfer(owner, amount);
    }

    // Allow the contract to receive ETH
    receive() external payable {}
}`