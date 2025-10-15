import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);

 
  useEffect(() => {
    fetch("https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setFiltered(data);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  
  useEffect(() => {
    const q = search.toLowerCase();
    const results = countries.filter((c) =>
      c.name.toLowerCase().includes(q)
    );
    setFiltered(results);
  }, [search, countries]);

  return (
    <>
      <div className="mainContainer">
        {/* Navbar */}
        <div className="navContainer">
          <p className="logo">Vittaka</p>
          <div className="navItems">
            <p>Product</p>
            <p>Features</p>
            <p>Marketplace</p>
            <p>Company</p>
          </div>
          <button className="loginBtn">Log in →</button>
        </div>

      
        <div className="cardContainer">
          <input
            type="text"
            placeholder="Search country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="searchBox"
          />

          <div className="searchContent">

            <div className="listPanel">
              {filtered.length > 0 ? (
                filtered.map((country) => (
                  <div
                    key={country.name}
                    className={`listItem ${
                      selected && selected.name === country.name ? "active" : ""
                    }`}
                    onClick={() => setSelected(country)}
                  >
                    <img src={country.flag} alt={country.name} />
                    <span>{country.name}</span>
                  </div>
                ))
              ) : (
                <p className="noResult">No country found!</p>
              )}
            </div>

           
            <div className="detailPanel">
              {selected ? (
                <>
                  <img
                    src={selected.flag}
                    alt={selected.name}
                    className="flagImg"
                  />
                  <h2>{selected.name}</h2>
                  <p className="role">Country Details</p>
                  <div className="info">
                    <p>
                      <strong>Capital:</strong> {selected.capital}
                    </p>
                    <p>
                      <strong>Region:</strong> {selected.region}
                    </p>
                    <p>
                      <strong>Population:</strong>{" "}
                      {selected.population.toLocaleString()}
                    </p>
                   
                  </div>
                  <button className="viewBtn">View Profile</button>
                </>
              ) : (
                <p className="placeholder">Select a country to view details</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
