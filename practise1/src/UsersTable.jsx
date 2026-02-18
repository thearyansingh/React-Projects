import React, { useEffect, useState } from "react";
import axios from "axios";
const UsersTable = () => {
  const [userData, setUserData] = useState([]);

  const [perPage, setPerPage] = useState(5);
  const [pageNumber, setpageNumber] = useState(1);
  const [pagination, setPagination] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  // const  filterData=userData.filter((data)=>data.name==search)
  let lastIndex = perPage * pageNumber;
  let firstIndex = lastIndex - perPage;
  const [modifiedData, setModifiedData] = useState([]);
  const datafetch = async () => {
    try {
      const { data } = await axios.get(
        "https://jsonplaceholder.typicode.com/users",
      );

      setUserData(data);
      console.log(firstIndex);
      console.log(lastIndex);

      setModifiedData(data.slice(firstIndex, lastIndex));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    datafetch();
  }, [lastIndex, firstIndex]);

  useEffect(() => {
    let data = userData
      .filter((user) => {
        return (
          user.name.toLowerCase() || user?.company?.name.toLowerCase()
        ).includes(searchQuery.toLowerCase());
      })
      .slice(firstIndex, lastIndex);

    setModifiedData(data);
  }, [searchQuery, firstIndex, lastIndex]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        maxWidth: "100vw",
        height: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          backgroundColor: "gray",
          flexDirection: "column",
          justifyContent: "center",
          gap: "20px",
          alignItems: "center",
          height: "70%",
          width: "80%",
          padding: "50px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            style={{ width: "100px", padding: "10px" }}
            placeholder="search user"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select name="" id="" onChange={(e) => setPerPage(e.target.value)}>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
          <button>Reload</button>
        </div>
        <table
          style={{ border: "2px solid black", padding: "10px", width: "80%" }}
        >
          <thead>
            <tr>
              <th>Id</th>
              <th>name</th>
              <th>email</th>
              <th>company</th>
              <th>city</th>
              <th>phone</th>
            </tr>
          </thead>
          <tbody>
            {modifiedData?.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.company.name}</td>
                <td>{item.address.city}</td>
                <td>{item.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <button>prev</button>
          <button >
            next
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersTable;
