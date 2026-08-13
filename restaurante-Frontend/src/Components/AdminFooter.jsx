import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminFooter() {
  const navigate = useNavigate();

  return (
    <footer
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "125px",
        background: "rgba(9,15,15,0.95)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 30px",
        zIndex: 1000,
        boxShadow: "0 -8px 20px rgba(0,0,0,0.35)",
      }}
    >
      {/* Línea decorativa */}
      <div
        style={{
          position: "absolute",
          left: "20px",
          right: "20px",
          bottom: "12px",
          height: "2px",
          background:
            "linear-gradient(to right, transparent, #d9d9d9, transparent)",
        }}
      />

      <button
        onClick={() => navigate("/")}
        style={{
          background: "transparent",
          color: "#F5F5F5",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "30px",
          padding: "10px 28px",
          fontSize: "18px",
          fontWeight: "600",
          letterSpacing: "1px",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "#F5F5F5";
          e.target.style.color = "#090F0F";
          e.target.style.borderColor = "#F5F5F5";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "transparent";
          e.target.style.color = "#F5F5F5";
          e.target.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        ⏻ Salir
      </button>
    </footer>
  );
}