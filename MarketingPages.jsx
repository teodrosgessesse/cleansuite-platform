import React, { useState, useEffect } from "react";
import { CL } from "../data/theme";
import { PLANS, FEATURES as MF, TESTIMONIALS as TESTI } from "../data/constants";

export const MNav = ({ onLogin, onSignup }) => {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, padding: "0 24px", height: 64, background: sc ? "rgba(255,255,255,.95)" : "transparent", backdropFilter: sc ? "blur(12px)" : "none", borderBottom: sc ? `1px solid ${CL.border}` : "none", transition: "all .3s" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${CL.accent}, #7C3AED)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "#fff" }}>CS</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: CL.navy }}>CleanSuite</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {["Features", "Pricing", "Testimonials"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} style={{ padding: "6px 12px", fontSize: 13, fontWeight: 500, color: CL.textMuted, textDecoration: "none" }}>{s}</a>
          ))}
          <button onClick={onLogin} style={{ padding: "7px 14px", fontSize: 12, fontWeight: 600, color: CL.accent, background: "transparent", border: `1px solid ${CL.accent}33`, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", marginLeft: 6 }}>Log In</button>
          <button onClick={onSignup} style={{ padding: "7px 16px", fontSize: 12, fontWeight: 700, color: CL.white, background: CL.accent, border: "none", borderRadius: 8, cursor: "pointer", fontFamily: "inherit" }}>Free Trial</button>
        </div>
      </div>
    </nav>
  );
};

export const MHero = ({ onSignup }) => (
  <section style={{ padding: "130px 24px 70px", background: `linear-gradient(170deg, ${CL.bg}, ${CL.accentDim} 50%, ${CL.bg})` }}>
    <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
      <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: CL.emeraldDim, color: CL.emerald, fontSize: 12, fontWeight: 700, marginBottom: 20 }}>
        🎉 50% OFF ALL PLANS FOR THE FIRST YEAR
      </div>
      <h1 style={{ margin: 0, fontSize: 48, fontWeight: 900, lineHeight: 1.1, color: CL.navy, maxWidth: 700, marginLeft: "auto", marginRight: "auto" }}>
        The modern platform for dry cleaning businesses
      </h1>
      <p style={{ margin: "18px auto 0", fontSize: 17, lineHeight: 1.6, color: CL.textMuted, maxWidth: 540 }}>
        POS, order tracking, CRM, dashboards, loyalty, and reporting.
      </p>
      <div style={{ marginTop: 28 }}>
        <button onClick={onSignup} style={{ padding: "13px 30px", fontSize: 15, fontWeight: 700, color: CL.white, background: CL.accent, border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "inherit" }}>
          Start 30-Day Free Trial
        </button>
      </div>
      <div style={{ marginTop: 20, display: "flex", gap: 20, justifyContent: "center", fontSize: 13, color: CL.textDim }}>
        <span>✓ 30-day trial</span><span>✓ No credit card</span><span>✓ 5 min setup</span>
      </div>
    </div>
  </section>
);

export const MFeats = () => (
  <section id="features" style={{ padding: "70px 24px", background: CL.bg }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: CL.accent, marginBottom: 8 }}>Features</div>
        <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800, color: CL.navy }}>Everything your business needs</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 18 }}>
        {MF.map((f) => (
          <div key={f.t} style={{ padding: 22, borderRadius: 14, background: CL.white, border: `1px solid ${CL.border}`, boxShadow: CL.shadow }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: CL.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: CL.accent, marginBottom: 12 }}>{f.icon}</div>
            <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 700, color: CL.navy }}>{f.t}</h3>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: CL.textMuted }}>{f.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const MPricing = ({ onSignup }) => (
  <section id="pricing" style={{ padding: "70px 24px", background: CL.navy }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#60A5FA", marginBottom: 8 }}>Pricing</div>
        <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800, color: CL.white }}>Simple, transparent pricing</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
        {PLANS.map((p) => (
          <div key={p.id} style={{ padding: 26, borderRadius: 16, background: p.popular ? "linear-gradient(135deg, #1E3058, #2A3F6B)" : "rgba(255,255,255,.06)", border: `1px solid ${p.popular ? CL.accent : "rgba(255,255,255,.1)"}`, position: "relative" }}>
            {p.popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", padding: "4px 14px", borderRadius: 12, background: CL.accent, color: CL.white, fontSize: 10, fontWeight: 800, textTransform: "uppercase" }}>Most Popular</div>}
            <h3 style={{ margin: "0 0 2px", fontSize: 19, fontWeight: 800, color: CL.white }}>{p.name}</h3>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.4)", marginBottom: 10 }}>{p.sub}</div>
            <div style={{ marginBottom: 4 }}>
              <span style={{ fontSize: 15, color: "rgba(255,255,255,.3)", textDecoration: "line-through" }}>${p.price}/mo</span>
              <span style={{ fontSize: 10, color: CL.coral, marginLeft: 8, fontWeight: 700 }}>50% OFF</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginBottom: 18 }}>
              <span style={{ fontSize: 40, fontWeight: 900, color: CL.emeraldLight }}>${p.disc}</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,.4)" }}>/mo 1st yr</span>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 14 }}>
              {p.feats.map((f) => (
                <div key={f} style={{ display: "flex", gap: 7, marginBottom: 7 }}>
                  <span style={{ color: CL.emeraldLight, fontSize: 11 }}>✓</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,.65)" }}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={() => onSignup()} style={{ marginTop: 14, width: "100%", padding: "11px 0", borderRadius: 10, border: "none", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", background: p.popular ? CL.accent : "rgba(255,255,255,.1)", color: p.popular ? CL.white : "rgba(255,255,255,.7)" }}>Start Free Trial</button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const MTestis = () => (
  <section id="testimonials" style={{ padding: "70px 24px", background: CL.bg }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: CL.accent, marginBottom: 8 }}>Testimonials</div>
        <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800, color: CL.navy }}>Trusted by dry cleaning owners</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 18 }}>
        {TESTI.map((t) => (
          <div key={t.n} style={{ padding: 22, borderRadius: 14, background: CL.white, border: `1px solid ${CL.border}`, boxShadow: CL.shadow }}>
            <div style={{ fontSize: 26, color: CL.accent, marginBottom: 6 }}>"</div>
            <p style={{ margin: "0 0 14px", fontSize: 13, lineHeight: 1.7, color: CL.text, fontStyle: "italic" }}>{t.q}</p>
            <div style={{ borderTop: `1px solid ${CL.borderLight}`, paddingTop: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: CL.navy }}>{t.n}</div>
              <div style={{ fontSize: 11, color: CL.textMuted }}>{t.r}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const MFoot = ({ onSignup }) => (
  <section style={{ padding: "50px 24px 30px", background: CL.navy, color: "rgba(255,255,255,.5)" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
      <button onClick={onSignup} style={{ padding: "10px 24px", borderRadius: 10, border: "none", background: CL.accent, color: CL.white, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Get Started</button>
      <div style={{ marginTop: 30, fontSize: 11 }}>© 2025 CleanSuite.</div>
    </div>
  </section>
);
