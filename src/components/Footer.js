// src/components/Footer.js
function Footer() {
  return (
    <div
      style={{
        background: "#111",
        color: "#aaa",
        padding: "50px 80px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <p style={{ cursor: "pointer" }}>Home</p>
        <p style={{ cursor: "pointer" }}>Movies</p>
        <p style={{ cursor: "pointer" }}>Series</p>
        <p style={{ cursor: "pointer" }}>Trending</p>
        <p style={{ cursor: "pointer" }}>Contact</p>
      </div>
      <div style={{ fontSize: "14px", color: "#555", textAlign: "center" }}>
        TunisFlix Ultra © 2026 | Designed with ❤️
      </div>
    </div>
  );
}

export default Footer;