// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ALULogoToken is ERC20, Ownable {
    uint256 public constant TOTAL_SUPPLY = 1_000_000 * 10**18;

    constructor(address initialOwner) 
        ERC20("ALU Logo Token", "ALUT") 
        Ownable(initialOwner) 
    {
        // Mint all tokens to the initial owner (the ALU Logo owner)
        _mint(initialOwner, TOTAL_SUPPLY);
    }

    function distributeShares(address recipient, uint256 amount) public onlyOwner {
        require(amount > 0, "Amount must be greater than zero");
        // amount * 10**18 accounts for the 18 decimal places of ERC-20 tokens
        _transfer(msg.sender, recipient, amount * 10**18);
    }

    function ownershipPercentage(address account) public view returns (uint256) {
        uint256 balance = balanceOf(account);
        // We divide by 10**18 to get the human-readable whole number
        return (balance * 100) / TOTAL_SUPPLY;
    }
}