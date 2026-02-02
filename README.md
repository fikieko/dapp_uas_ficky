Struktur folder :
- backend
- frontend
- smart-contracts

Langkah instalasi dan menjalankannya
- Backend
    - Buka terminal dan jalankan perintah cd backend
    - Jalankan perintah npm init -y
    - Jalankan perintah npm install express cors
    - Untuk menjalankan server dengan node server.js
    - Server akan berjalan di port http://localhost:5000

- Fronted
    - Buka terminal dan jalankan perintah cd frontend
    - Jalankan perintah npx create-react-app .
    - Jalankan perintah npm install ethers
    - Untuk menjalankan server dengan npm start
    - Aplikasi akan terbuka otomatis di port http://localhost:3000

Integrasi Blockchain 
- Jaringan: Ethereum Sepolia Testnet.
- Provider: MetaMask.
- Library: Ethers.js.

Fitur dan pengangan error
- Koneksi wallet: Berhasil terhubung dengan akun metamask
- Balance display: Menampilkan saldo dalam bentuk ETH
- Responsif: Menggunakan css supaya tampilan tetap terlihat rapi di mobile maupun desktop
- Error handling: Memberi notif jika metamask tidak terdeteksi atau koneksi gagal