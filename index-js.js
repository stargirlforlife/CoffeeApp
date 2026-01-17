
const fundButton=document.getElementById("fundButton");
const ethAmountInput=document.getElementById("ethAmount")
const connectButton=document.getElementById("connectButton")
const balanceButton=document.getElementById("balanceButton")
const withdrawButton =document.getElementById("withdrawButton")
import { createWalletClient, custom,createPublicClient,parseEther,defineChain } from "https://esm.sh/viem";
import { contractAddress,coffeeAbi } from "../constants-js.js";
import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.8.1/dist/ethers.min.js"

let walletClient
let publicClient




async function connect() {
  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      transport: custom(window.ethereum),
    });

    const addresses = await walletClient.requestAddresses();

    console.log("Connected:", addresses[0]);

    connectButton.innerHTML = "Connected";
    return addresses[0];
  } else {
    connectButton.innerHTML = "Please install MetaMask";
    return null;
  }
}


connectButton.onclick=connect

async function withdraw(){
  console.log("withdrawing Funds....")

  if(typeof window.ethereum!=="undefined"){

    walletClient=createWalletClient({
      transport: custom(window.ethereum),
    });
    const [connectedAccount]=await walletClient.requestAddresses();
    const currentChain=await getCurrentChain(walletClient)

    publicClient=createPublicClient({
      transport: custom(window.ethereum),
    });
    const {request}=await publicClient.simulateContract({
      address: contractAddress,
      abi:coffeeAbi,
      functionName: "withdraw",
      account: connectedAccount,
      chain: currentChain,
    });

    const hash=await walletClient.
    writeContract(request)
    console.log("Withdraw transaction hash:",hash)
  }else{
    connectButton.innerHTML="please install metaMask!"
  }
}

async function fund(){

    const ethAmount=ethAmountInput.value;
    console.log(`Funding with ${ethAmount}..`)

     if(typeof  window.ethereum!=="undefined"){
        walletClient=createWalletClient({
            transport: custom(window.ethereum)
        })
          const [connectedAccount] =     await walletClient.requestAddresses()
          const currentChain=await getCurrentChain(walletClient)
                publicClient=createPublicClient

                publicClient=createPublicClient({
            transport: custom(window.ethereum)
        })

       const {request}= await publicClient.simulateContract({
            address:contractAddress,
            abi: coffeeAbi,
            functionName: "fund",
            account:connectedAccount,
            chain: currentChain,
            value: parseEther(ethAmount) ,
        })
        console.log(request)

    }else{
        connectButton.innerHtml="please install meta mask"
    }

}


async function getCurrentChain(client) {
  const chainId = await client.getChainId()
  const currentChain = defineChain({
    id: chainId,
    name: "Custom Chain",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: ["http://localhost:8545"],
      },
    },
  })
  return currentChain
}

async function getbalance(){
  if (typeof window.ethereum !== "undefined") {
    publicClient = createPublicClient({
      transport: custom(window.ethereum),
    });

    const balance= await publicClient.getBalance({
      address :contractAddress
    })
   console.log(ethers.formatEther(balance))

  }


}
fundButton.onclick=fund
balanceButton.onclick=getbalance
withdrawButton.onclick=withdraw


