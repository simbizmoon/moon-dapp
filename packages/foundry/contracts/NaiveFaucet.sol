pragma solidity 0.8.28;

contract NaiveFaucet {
    receive() external payable {}

    // Function to withdraw Ether from the contract
    function withdraw(uint256 amount) public {
        require(amount <= address(this).balance, "Insufficient balance in faucet");
        payable(msg.sender).transfer(amount);
    }
}
