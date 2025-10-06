import React, { useEffect, useState } from "react";
import client from "../api/client";
import { Routes, Route, Link, useParams } from "react-router-dom";


interface Country {
  name: { common: string; official: string };
  flags: { png: string };
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
}


const CountryList: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    client
      .get("/all?fields=name,flags,population,region")
      .then((res) => setCountries(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2> Ứng dụng Tra cứu Quốc gia</h2>

      <input
        type="text"
        placeholder=" Tìm kiếm quốc gia..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginBottom: "15px", width: "250px" }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {filtered.map((country) => (
          <Link
            key={country.name.common}
            to={`/bai1/${country.name.common}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              style={{ width: "100%", borderRadius: "5px" }}
            />
            <h4>{country.name.common}</h4>
            <p>Dân số: {country.population.toLocaleString()}</p>
            <p>Khu vực: {country.region}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};


const CountryDetail: React.FC = () => {
  const { name } = useParams();
  const [country, setCountry] = useState<Country | null>(null);

  useEffect(() => {
    client
      .get(
        `/name/${name}?fields=name,flags,population,region,subregion,capital`
      )
      .then((res) => setCountry(res.data[0]))
      .catch((err) => console.error(err));
  }, [name]);

  if (!country) return <p>Đang tải dữ liệu...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link
  to="/bai1"
  style={{
    display: "inline-block",
    backgroundColor: "#ccc",
    color: "black",
    padding: "6px 12px",
    textDecoration: "none",
    border: "1px solid #999",
    borderRadius: "0", // góc vuông
    marginBottom: "10px",
  }}
>
  ← Quay lại
</Link>


      <h2>{country.name.common}</h2>
      <img
        src={country.flags.png}
        alt={country.name.common}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p>
        <b>Tên chính thức:</b> {country.name.official}
      </p>
      <p>
        <b>Dân số:</b> {country.population.toLocaleString()}
      </p>
      <p>
        <b>Khu vực:</b> {country.region}
      </p>
      {country.subregion && (
        <p>
          <b>Tiểu khu vực:</b> {country.subregion}
        </p>
      )}
      {country.capital && (
        <p>
          <b>Thủ đô:</b> {country.capital.join(", ")}
        </p>
      )}
    </div>
  );
};


const Bai1: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<CountryList />} />
      <Route path=":name" element={<CountryDetail />} />
    </Routes>
  );
};

export default Bai1;
