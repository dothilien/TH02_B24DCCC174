import { useState, useEffect } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_KEY = "thewdb";


const MovieSearch = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      if (res.data.Search) {
        setMovies(res.data.Search);
      } else {
        setMovies([]);
        alert("Không tìm thấy phim nào!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bài 3: Ứng dụng tìm kiếm phim </h2>
      <input
        type="text"
        placeholder="Nhập tên phim..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "8px 12px" }}>
        Tìm
      </button>

      {loading && <p>Đang tải...</p>}

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px", gap: "16px" }}>
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            style={{
              width: "200px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"}
              alt={movie.Title}
              style={{ width: "100%", borderRadius: "4px" }}
            />
            <h4>{movie.Title}</h4>
            <p>{movie.Year}</p>
            <Link to={`detail/${movie.imdbID}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};


const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
        setMovie(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDetail();
  }, [id]);

  if (!movie) return <p>Đang tải...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>← Quay lại</button>
      <h2>{movie.Title}</h2>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
        alt={movie.Title}
        style={{ width: "300px", borderRadius: "8px" }}
      />
      <p><b>Năm phát hành:</b> {movie.Year}</p>
      <p><b>Thể loại:</b> {movie.Genre}</p>
      <p><b>Đạo diễn:</b> {movie.Director}</p>
      <p><b>Diễn viên:</b> {movie.Actors}</p>
      <p><b>Nội dung:</b> {movie.Plot}</p>
    </div>
  );
};


const Bai3 = () => {
  return (
    <Routes>
      <Route path="/" element={<MovieSearch />} />
      <Route path="detail/:id" element={<MovieDetail />} />
    </Routes>
  );
};

export default Bai3;
