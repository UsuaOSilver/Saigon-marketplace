// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Chainlink price feed interface, kept locally so the project does not need the
// whole @chainlink/contracts package (which bundled outdated OpenZeppelin copies).
// Source: https://github.com/smartcontractkit/chainlink (AggregatorV3Interface.sol)
interface AggregatorV3Interface {
  function decimals() external view returns (uint8);

  function description() external view returns (string memory);

  function version() external view returns (uint256);

  function getRoundData(
    uint80 _roundId
  ) external view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound);

  function latestRoundData()
    external
    view
    returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound);
}
