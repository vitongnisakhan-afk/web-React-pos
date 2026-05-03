import React from "react";

function HomeGrid({ title, total }) {
  return (
    <div
      style={{
        backgroundColor: "gray",
        padding: 10,
        borderRadius: 5,
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <div style={{ fontSize: 26, fontWeight: "bold" }}>{title}</div>
      <div style={{ fontSize: 20 }}>{total}</div>
    </div>
  );
}

export default HomeGrid;
