import { ethers } from "ethers";

export const SEPOLIA_CHAIN_ID_DEC = 11155111;
export const SEPOLIA_CHAIN_ID_HEX = "0xaa36a7";

// Создаём провайдер
const createProvider = () => {
  if (globalThis?.ethereum) 
    return new ethers.BrowserProvider(globalThis.ethereum);

  return new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/a2c5ad253ab644ee9f1c318d675bedc8");
};

// Внутренняя функция для переключения на Sepolia
const switchToSepolia = async (): Promise<void> => {
  if (!globalThis?.ethereum) 
    return; // без кошелька не переключаем

  try {
    await globalThis.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
    });
  } catch (e: any) {
    // 4902 — сеть не добавлена в кошелёк
    if (e?.code === 4902) {
      await globalThis.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: SEPOLIA_CHAIN_ID_HEX,
            chainName: "Sepolia Test Network",
            rpcUrls: ["https://sepolia.infura.io/v3/a2c5ad253ab644ee9f1c318d675bedc8"],
            nativeCurrency: { name: "SepoliaETH", symbol: "ETH", decimals: 18 },
            blockExplorerUrls: ["https://sepolia.etherscan.io"],
          },
        ],
      });
    } else {
      throw e;
    }
  }
};

// Функция для получения провайдера с автоматическим переключением на Sepolia
export const getSepoliaProvider = async () => {
  const provider = createProvider();

  // Если есть кошелёк — проверяем сеть и переключаемся на Sepolia
  if (globalThis?.ethereum) {
    try {
      const network = await provider.getNetwork();
      const currentChainId = Number(network.chainId);

      if (currentChainId !== SEPOLIA_CHAIN_ID_DEC) {
        await switchToSepolia();
        // После переключения возвращаем обновлённый провайдер
        return createProvider();
      }
    } catch (error) {
      console.error("Ошибка при проверке/переключении сети:", error);
      throw new Error("Не удалось переключиться на сеть Sepolia");
    }
  }

  return provider;
};
