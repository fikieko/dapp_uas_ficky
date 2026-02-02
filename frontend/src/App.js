import React, { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import TransactionList from './components/TransactionList';
import BalanceDisplay from './components/BalanceDisplay';
import './App.css';

function App() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');

  return (
    <div className="container">
      <header>
        <h1>Web3 DApp UAS</h1>
        <p>Informatika - Universitas Nahdlatul Ulama Yogyakarta</p>
      </header>

      <div className="top-section">
        {/* Mengirim setAccount dan setBalance sebagai props agar data tersinkronasi */}
        <WalletConnect setAccount={setAccount} setBalance={setBalance} account={account} />
        {account && <BalanceDisplay balance={balance} />}
      </div>

      <hr />

      <section>
        <h2 style={{ textAlign: 'center', margin: '30px 0' }}>Daftar Transaksi (Backend)</h2>
        <TransactionList />
      </section>
    </div>
  );
}

export default App;