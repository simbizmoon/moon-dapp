pragma solidity 0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MOONTFaucet {
    IERC20 public _MOONToken;
    address public _MOONTOwner;

    constructor(address _moontokenAddress, address moontOwner) {
        _MOONToken = IERC20(_moontokenAddress);
        _MOONTOwner = moontOwner;
    }

    // Function to withdraw MOONToken from the contract
    function withdraw(uint256 amount) public {
        require(amount <= 10e18, "At most 10 MNT");
        require(_MOONToken.transferFrom(_MOONTOwner, msg.sender, amount), "Transfer failed");
    }
}
