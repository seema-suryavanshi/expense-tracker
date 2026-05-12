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

       <option value="USD">USD 🇺🇸</option>
<option value="INR">INR 🇮🇳</option>
<option value="EUR">EUR 🇪🇺</option>
<option value="GBP">GBP 🇬🇧</option>
<option value="JPY">JPY 🇯🇵</option>
<option value="AED">AED 🇦🇪</option>
<option value="CAD">CAD 🇨🇦</option>
<option value="AUD">AUD 🇦🇺</option>
<option value="CNY">CNY 🇨🇳</option>
<option value="SGD">SGD 🇸🇬</option>
<option value="CHF">CHF 🇨🇭</option>
<option value="RUB">RUB 🇷🇺</option>
<option value="KRW">KRW 🇰🇷</option>
<option value="NZD">NZD 🇳🇿</option>
<option value="SAR">SAR 🇸🇦</option>
<option value="ZAR">ZAR 🇿🇦</option>
<option value="PKR">PKR 🇵🇰</option>
<option value="BDT">BDT 🇧🇩</option>
<option value="LKR">LKR 🇱🇰</option>
<option value="THB">THB 🇹🇭</option>
      </select>

      <h3>
        Converted Total: {convertedAmount}
      </h3>

    </div>
  );
}

export default CurrencyConverter;