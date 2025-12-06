// SPDX-License-Identifier: MIT
pragma solidity >= 0.8.21;

contract Token {
    string public name = "My_Token";
    string public symbol = "MTK";
    uint256 public decimals = 18;
    uint256 public totalSupply;

    // Track balances
    mapping(address => uint256) public balanceOf;

    constructor() {
        // Initial token distribution can be handled here
        totalSupply = 1000000 * (10 ** decimals); // Example: 1 million tokens
        balanceOf[msg.sender] = totalSupply; // Assign all tokens to contract deployer
    }   

    // event
    event Transfer(address indexed from, address indexed to, uint256 value);

    // send tokens
    function transfer(address _to, uint256 _value) public returns (bool success) {
        require(_to != address(0), "Invalid address");
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    } 

}