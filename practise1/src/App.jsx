import { useState } from "react";

const App = () => {
  const options = [
    {id:1, label: "shoe"},
    { id:2, label: "tshirt"},
    { d:3, label: "banana" },
    {id:4, label: "mango" },
    {id:5, label: "apple"},
    {id:6, label: "laptop"},
    {id:7, label: "laptop"},
    {id:8, label: "laptop"},

  ];
  const [search, setSearch] = useState("");
  const searchFilter = options.filter((item) =>
   item.label
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <h3>Search Dropdown</h3>

      <input
        type="text"
        placeholder="Search by name, category, price..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
        }}
      />

      <select style={{ width: "100%", padding: "8px" }}>
        {searchFilter.map((item) => (
          <option key={item.id} value={item.label}>
            {item.label}
          </option>
        ))}
      </select>
    </>
  );
};

export default App;
