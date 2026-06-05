import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Home Page</h1>
      <button onClick={() => navigate("/products")}>
        პროდუქტების ნახვა
      </button>
    </div>
  );
}

export default Home;