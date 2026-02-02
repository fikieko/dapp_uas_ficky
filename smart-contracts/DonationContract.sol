// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DonationContract {
    struct Donor {
        address addr;
        uint256 amount;
    }
    
    Donor[] public donors; // [cite: 160]

    function donate() public payable {
        require(msg.value > 0, "Donasi harus lebih dari 0.");
        donors.push(Donor(msg.sender, msg.value));
    }

    function getDonorCount() public view returns (uint256) {
        return donors.length;
    }
}