import { ethers } from "ethers";
import { contactAbi } from "../config";
import { getSepoliaProvider } from "../provider";

export const contact = async (contactAddress: string) => {
  const provider = await getSepoliaProvider();
  return new ethers.Contract(contactAddress, contactAbi, provider);
};