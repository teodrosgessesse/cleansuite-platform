import React from "react";
import { D } from "../data/theme";
import { PP } from "../data/constants";

export const DBadge = ({ children, color = D.accent }) => (
  <span style={{ display: "inline-flex", padding: "2px 9px", borderRadius: 20, fontSize: 10, fontWeight: 700, background: color + "1A", color, border: `1px solid ${color}33`, textTransform: "uppercase" }}>
    {children}
  </span>
);

export const DCard = ({ children, sx = {}, onClick }) => (
  <div onClick={onClick} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 12, padding: 16, cursor: onClick ? "pointer" : "default", ...sx }}>
    {children}
  </div>
);

export const DInp = ({ label, value, onChange, placeholder, type = "text", sx = {} }) => (
  <div style={{ marginBottom: 12, ...sx }}>
    {label && (
      <label style={{ display: "block", fontSize: 10, fontWeight: 700, color: D.textDim, marginBottom: 3, letterSpacing: 0.8, textTransform: "uppercase" }}>
        {label}
      </label>
    )}
    <input
      type={type} value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ width: "100%", padding: "10px 12px", background: D.bg, border: `1px solid ${D.border}`, borderRadius: 8, color: D.text, fontSize: 13, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
      onFocus={(e) => { e.target.style.borderColor = D.accent; }}
      onBlur={(e) => { e.target.style.borderColor = D.border; }}
    />
  </div>
);

export const DBtn = ({ children, v = "primary", onClick, disabled, full, sx = {} }) => {
  const vr = {
    primary: { bg: D.accent, c: D.white },
    success: { bg: D.success, c: D.white },
    ghost: { bg: "transparent", c: D.textMuted, border: `1px solid ${D.border}` },
    outline: { bg: "transparent", c: D.accent, border: `1px solid ${D.accent}44` },
  }[v];
  return (
    <button onClick={onClick} disabled={disabled} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px 16px", fontSize: 12, fontWeight: 600, fontFamily: "inherit", background: vr.bg, color: vr.c, border: vr.border || "none", borderRadius: 8, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1, width: full ? "100%" : "auto", ...sx }}>
      {children}
    </button>
  );
};

export const DStat = ({ label, value, sub, color = D.accent, icon, onClick }) => (
  <DCard onClick={onClick} sx={{ flex: "1 1 150px", minWidth: 125, border: `1px solid ${onClick ? color + "33" : D.border}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={{ fontSize: 9, color: D.textDim, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4, fontWeight: 700 }}>{label}</div>
        <div style={{ fontSize: 21, fontWeight: 800, color: D.text, lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 10, color: D.textMuted, marginTop: 3 }}>{sub}</div>}
      </div>
      {icon && (
        <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: color + "15", color, fontSize: 13 }}>
          {icon}
        </div>
      )}
    </div>
    {onClick && <div style={{ fontSize: 8, color, marginTop: 4, fontWeight: 600 }}>View ›</div>}
  </DCard>
);

export const DModal = ({ open, onClose, title, children, wide }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,.75)", backdropFilter: "blur(6px)", padding: 16 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: D.surface, border: `1px solid ${D.border}`, borderRadius: 16, width: "100%", maxWidth: wide ? 720 : 500, maxHeight: "90vh", overflow: "auto" }}>
        <div style={{ padding: "14px 20px", borderBottom: `1px solid ${D.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: D.surface, zIndex: 2, borderRadius: "16px 16px 0 0" }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: D.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: D.textDim, fontSize: 18, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
};

export const Pager = ({ total, pg, setPg }) => {
  const pages = Math.ceil(total / PP);
  if (pages <= 1) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, justifyContent: "center" }}>
      <button onClick={() => setPg(Math.max(0, pg - 1))} disabled={pg === 0} style={{ padding: "3px 10px", borderRadius: 6, border: "none", background: D.surfaceAlt, color: pg === 0 ? D.textDim : D.text, cursor: pg === 0 ? "default" : "pointer", fontFamily: "inherit", fontSize: 11 }}>Prev</button>
      <span style={{ fontSize: 11, color: D.textMuted }}>Page {pg + 1}/{pages}</span>
      <button onClick={() => setPg(Math.min(pages - 1, pg + 1))} disabled={pg >= pages - 1} style={{ padding: "3px 10px", borderRadius: 6, border: "none", background: D.surfaceAlt, color: pg >= pages - 1 ? D.textDim : D.text, cursor: pg >= pages - 1 ? "default" : "pointer", fontFamily: "inherit", fontSize: 11 }}>Next</button>
      <span style={{ fontSize: 10, color: D.textDim }}>({total})</span>
    </div>
  );
};
