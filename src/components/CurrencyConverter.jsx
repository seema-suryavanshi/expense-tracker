function CurrencyConverter({
  currency,
  setCurrency,
  convertedAmount,
}) {

  return (
    <div className="card">

      <h2>Currency Converter</h2>

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >

        <option value="INR">INR</option>

        <option value="EUR">EUR</option>

        <option value="GBP">GBP</option>

      </select>

      <h3>
        Converted Total: {convertedAmount}
      </h3>

    </div>
  );
}

export default CurrencyConverter;