import React, { useEffect, useState } from "react";

function PropertiesList() {
  // 1. State to hold the list of properties
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. Fetch properties from the backend when the page loads
  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data.data.properties); // adjust if your API response is different
        setLoading(false);
      });
  }, []);

  // 3. Show loading spinner if still loading
  if (loading) return <div>Loading houses...</div>;

  // 4. Show the list of properties
  return (
    <div>
      <h1>Properties</h1>
      <div style={{ display: "flex", gap: "1rem" }}>
        {properties.map((property) => (
          <div
            key={property.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1rem",
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "2rem" }}>🏠</div>
            <div>
              <strong>{property.title}</strong>
            </div>
            <div>Price: ${property.price}</div>
            <div>Location: {property.location}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PropertiesList;