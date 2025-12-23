async function connectWallet() {
    if (window.ethereum) {
        alert("MetaMask Connected (Demo)");
    } else {
        alert("MetaMask not installed");
    }
}
