import { ethers } from "ethers";
import { contact } from "../contracts/contact";
import { contactFactory } from "../contracts/contactFactory";

export const getContactByAddress = async (address: string): Promise<{ telegram: string, discord: string, desc: string } | null> => {
    const contactFactoryContract = await contactFactory();
    const contactAddress = await contactFactoryContract.ownerToContact(address);
    if (contactAddress === ethers.ZeroAddress) {
        return null;
    }
    const contactContract = await contact(contactAddress);
    const telegram = await contactContract.telegram();
    const discord = await contactContract.discord();
    const desc = await contactContract.desc();

    return { telegram, discord, desc };
}