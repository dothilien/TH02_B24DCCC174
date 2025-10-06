import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface RatesResponse {
  base_code: string;
  rates: Record<string, number>;
}

const Bai2: React.FC = () => {
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchRates(baseCurrency);
  }, [baseCurrency]);

  const fetchRates = async (currency: string) => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get<RatesResponse>(
        `https://open.er-api.com/v6/latest/${currency}`
      );
      setRates(res.data.rates);
    } catch (err) {
      setError("Không thể tải dữ liệu tỷ giá.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button
  onClick={() => navigate(-1)}
  className="bg-gray-300 text-black px-4 py-2 hover:bg-gray-400"
>
  ← Quay lại
</button>


      <h2> Quy đổi tỉ giá tiền tệ</h2>

      <div style={{ marginBottom: "15px" }}>
        <label style={{ marginRight: "10px" }}>Chọn đơn vị tiền gốc:</label>
        <select
          value={baseCurrency}
          onChange={(e) => setBaseCurrency(e.target.value)}
          style={{
            padding: "6px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
          }}
        >
          <option value="USD">USD - Đô la Mỹ</option>
          <option value="EUR">EUR - Euro</option>
          <option value="VND">VND - Việt Nam đồng</option>
          <option value="JPY">JPY - Yên Nhật</option>
          <option value="GBP">GBP - Bảng Anh</option>
          <option value="AUD">AUD - Đô la Úc</option>
        </select>
      </div>

      {loading && <p>Đang tải dữ liệu...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <table border={1} cellPadding={6} style={{ borderCollapse: "collapse" }}>
  <thead>
    <tr>
      <th>Mã tiền tệ</th>
      <th>Tỉ giá so với {baseCurrency}</th>
    </tr>
  </thead>
  <tbody>
    {Object.entries(rates).map(([currency, rate]) => (
      <tr key={currency}>
        <td>{currency}</td>
        <td>{rate.toFixed(2)}</td>
      </tr>
    ))}
  </tbody>
</table>
      )}
    </div>
  );
};


const thStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "8px",
  textAlign: "left",
};

const tdStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "8px",
};

export default Bai2;
