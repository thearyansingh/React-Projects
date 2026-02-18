import React, { useState } from "react";
import data from "./countries_states_cities.json";
const CountryAssessment = () => {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ selectedCountry, selectedState, selectedCity });
    alert("form submitted");
  };

  const countryData = data.countries.find((c) => c?.name === selectedCountry);
  const stateData = countryData?.states?.find((s) => s?.name === selectedState);

  console.log(data);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          height: "300px",
          width: "400px",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "blue",
        }}
      >
        <form
          style={{
            height: "200px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
          onSubmit={handleSubmit}
          action=""
        >
          <select
            name="country"
            id=""
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="">selected country</option>
            {data?.countries?.map((e) => (
              <option key={e} value={e.name}>
                {e.name}
              </option>
            ))}
          </select>

          <select
            name="country"
            id=""
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">selected state</option>
            {countryData?.states?.map((st) => (
              <option key={st.id} value={st.name}>
                {st.name}
              </option>
            ))}
          </select>
          <select
            name="country"
            id=""
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">selected country</option>
            {stateData?.cities?.map((ct)=> (
              <option key={ct.id} value={ct.name}>
                {ct.name}
              </option>
            ))}
          </select>
          <button type="submit">submit</button>
        </form>
      </div>
    </div>
  );
};

export default CountryAssessment;
