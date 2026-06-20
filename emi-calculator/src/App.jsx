import React, { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(years) * 12;

    if (!principal || !monthlyRate || !months) {
      alert("Please enter all values");
      return;
    }

    const emiValue =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    setEmi(emiValue.toFixed(2));
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h1>EMI Calculator</h1>

      <input
        type="number"
        placeholder="Loan Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Interest Rate (%)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Loan Tenure (Years)"
        value={years}
        onChange={(e) => setYears(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateEMI}>
        Calculate EMI
      </button>

      {emi && (
        <div>
          <h2>Monthly EMI</h2>
          <p>₹ {emi}</p>
        </div>
      )}

      <hr />

      <h3>Subham Soni</h3>
      <p>sonisubham2701@gmail.com</p>

      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noreferrer"
      >
        <button>Built for Digital Heroes</button>
      </a>
    </div>
  );
}

export default App;