import React, { useState, useEffect } from 'react';

function TransactionList() {
  // menyimpan data transaksi dari backend
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // mengambil data dari backend API
    const fetchTransactions = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/transactions');
        const result = await response.json();
        
        if (result.success) {
          setTransactions(result.data); // Simpan data ke state
        }
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) return <p>Memuat transaksi...</p>;

  return (
    <div className="transaction-container">
      <h3>Daftar Transaksi (dari Backend)</h3>
      <div style={{ display: 'grid', gap: '10px' }}>
        {transactions.map((tx) => (
          <div key={tx.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <p><strong>Dari:</strong> {tx.from}</p>
            <p><strong>Jumlah:</strong> {tx.amount}</p>
            <p><small>{tx.timestamp}</small></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionList;