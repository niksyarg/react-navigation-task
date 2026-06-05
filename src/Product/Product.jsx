import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Products Page</h1>
      <p>აქ განთავსდება პროდუქტების სია</p>
      <button onClick={() => navigate("/")}>
        უკან დაბრუნება
      </button>
    </div>
  );
}

export default Products;