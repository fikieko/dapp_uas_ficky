import { ethers } from "ethers";
import { useState, useEffect } from 'react'; 

function WalletConnect() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          setAccount('');
        }
      });
    }
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        const balanceWei = await provider.getBalance(address);
        const balanceEth = ethers.formatEther(balanceWei);

        setAccount(address);
        setBalance(balanceEth);
      } catch (error) {
        console.error("Error connecting wallet", error);
        alert("Gagal menghubungkan wallet.");
      }
    } else {
      alert("Silakan install MetaMask!");
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <button onClick={connectWallet}>
        {account ? `Connected: ${account.substring(0, 6)}...` : "Connect MetaMask"}
      </button>
      {balance && <p>Balance: {balance} ETH</p>}
    </div>
  );
}

export default WalletConnect;