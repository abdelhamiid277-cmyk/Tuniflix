import { useState, useEffect } from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center", // العنوان في الوسط
        alignItems: "center",
        padding: "15px 0",
        zIndex: 1000,
        transition: "0.4s",
        background: scroll ? "rgba(17,17,17,0.95)" : "transparent",
        boxShadow: scroll ? "0 2px 15px rgba(0,0,0,0.7)" : "none",
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "1200px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
        }}
      >
        {/* أيقونات على اليسار */}
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <FaSearch style={{ cursor: "pointer" }} />
          <FaBell style={{ cursor: "pointer" }} />
        </div>

        {/* العنوان في الوسط */}
        <h1
          style={{
            color: "#E50914",
            fontSize: "32px",
            fontWeight: "bold",
            letterSpacing: "2px",
            textShadow: "0 0 15px rgba(255,0,0,0.8)", // Lumiere
            margin: 0,
          }}
        >
          TunisFlix
        </h1>

        {/* أيقونة المستخدم على اليمين */}
        <FaUserCircle style={{ cursor: "pointer", fontSize: "28px" }} />
      </div>
    </div>
  );
}

export default Navbar;