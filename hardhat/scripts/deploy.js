const hre = require("hardhat");

async function main() {
  const Greeter = await hre.ethers.deployContract("Greeter");
  await Greeter.waitForDeployment();

  console.log("Greeter deployed to:", Greeter.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
