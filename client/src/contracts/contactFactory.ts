import { ethers } from "ethers";
import { contactFactoryAddress, contactFactoryAbi } from "../config";
import { getSepoliaProvider } from "../provider";

export const contactFactory = async () => {
  const provider = await getSepoliaProvider();
  return new ethers.Contract(contactFactoryAddress, contactFactoryAbi, provider);
};