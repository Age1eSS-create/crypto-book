import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("CryptoBookModule", (m) => {
    const ContactFactory = m.contract("ContactFactory");

    console.log("Deploying Contact with:");

    return { ContactFactory };
});

// address 0x8488857299a1711fD7f28632C26F9cF43104d37D
