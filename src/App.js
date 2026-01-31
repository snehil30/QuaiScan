import { useEffect, useState } from "react";

export default function App() {
  const [blocks, setBlocks] = useState([]);
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    fetch("https://quaiscan.io/api/v2/blocks?items_count=5")
      .then(res => res.json())
      .then(data => setBlocks(data.items || []));
  }, []);

  useEffect(() => {
    fetch("https://quaiscan.io/api/v2/transactions?items_count=5")
      .then(res => res.json())
      .then(data => setTxs(data.items || []));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🚀 QuaiScan Dashboard</h1>

      <h2>🧱 Latest Blocks</h2>
      <ul>
        {blocks.map(b => (
          <li key={b.height}>
            Block #{b.height} — Tx: {b.tx_count}
          </li>
        ))}
      </ul>

      <h2>💸 Latest Transactions</h2>
      <ul>
        {txs.map(t => (
          <li key={t.hash}>
            {t.hash.slice(0, 25)}...
          </li>
        ))}
      </ul>
    </div>
  );
}