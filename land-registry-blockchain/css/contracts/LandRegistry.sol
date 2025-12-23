// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract LandRegistry {

    struct Land {
        string owner;
        string location;
        uint area;
        bool exists;
    }

    mapping(string => Land) public lands;

    function registerLand(
        string memory _landId,
        string memory _owner,
        string memory _location,
        uint _area
    ) public {
        require(!lands[_landId].exists, "Land already registered");
        lands[_landId] = Land(_owner, _location, _area, true);
    }

    function transferOwnership(
        string memory _landId,
        string memory _newOwner
    ) public {
        require(lands[_landId].exists, "Land not found");
        lands[_landId].owner = _newOwner;
    }

    function getLand(string memory _landId)
        public
        view
        returns (string memory, string memory, uint)
    {
        Land memory land = lands[_landId];
        return (land.owner, land.location, land.area);
    }
}
