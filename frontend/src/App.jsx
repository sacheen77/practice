import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/hello")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Frontend</h1>

      {data ? (
        <>
          <h2>{data.message}</h2>
          <p>Name from backend: <b>{data.name}</b></p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;
