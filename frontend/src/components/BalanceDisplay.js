import React from 'react';

function BalanceDisplay({ balance }) {
  return (
    <div style={{
      padding: '15px',
      backgroundColor: '#f0f8ff',
      borderRadius: '8px',
      border: '1px solid #007bff',
      marginTop: '10px',
      textAlign: 'center'
    }}>
      <h4 style={{ margin: '0', color: '#007bff' }}>Saldo Wallet</h4>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '5px 0' }}>
        {balance ? `${balance} ETH` : '0 ETH'}
      </p>
    </div>
  );
}

export default BalanceDisplay;