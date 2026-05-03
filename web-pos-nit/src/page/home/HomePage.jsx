import React, { useEffect, useState } from "react";
import { request } from "../../util/helper";
import HomeGrid from "../../component/home/HomeGrid";

function HomePage() {
  const [home, setHome] = useState([]);

  useEffect(() => {
    getList();
  }, []);

  const getList = async () => {
    
    const res = await request("home", "get");
    console.log("API Response:", res);

    
    if (res && res.list) {
      setHome(res.list);
    } else {
      console.warn("No data received from API");
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 15,
        padding: 20,
      }}
    >
      {home.length === 0 ? (
        <div style={{ fontSize: 20, textAlign: "center" }}>Loading...</div>
      ) : (
        home.map((item, index) => (
          <HomeGrid
            key={index}
            title={item.title}
            total={item.obj?.total ?? 0}
          />
        ))
      )}
    </div>
  );
}

export default HomePage;
