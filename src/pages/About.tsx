import { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { useNavigate } from "react-router-dom";

const stats = [
  { value: "200+", label: "Farmer Partners", icon: "🌾" },
  { value: "5000+", label: "Happy Customers", icon: "🛒" },
  { value: "24hrs", label: "Farm to Door", icon: "🚚" },
  { value: "40%", label: "Cheaper Than Market", icon: "💰" },
];

const values = [
  {
    title: "Direct From Farmers",
    desc: "We cut out every middleman. Your vegetables and fruits travel from a farmer's field straight to your door — fresher, faster, and fairer for everyone.",
    img: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&q=80",
    tag: "Zero Middlemen",
  },
  {
    title: "Next Day Delivery",
    desc: "Order before midnight and wake up to farm-fresh produce at your doorstep. We operate across major cities with temperature-controlled logistics.",
    img: "https://images.unsplash.com/photo-1506484381205-f7945653044d?w=600&q=80",
    tag: "Delivered in 24hrs",
  },
  {
    title: "Bulk Made Easy",
    desc: "Whether you're a restaurant, a hostel, or a household that loves to stock up — our bulk pricing makes premium produce accessible for everyone.",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
    tag: "Best Bulk Prices",
  },
];

const team = [
  {
    name: "Ravi Kumar",
    role: "Co-Founder & Farmer Relations",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    quote: "I grew up on a farm. I know what farmers deserve.",
  },
  {
    name: "Priya Sharma",
    role: "Head of Operations",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    quote: "Freshness isn't luck — it's logistics done right.",
  },
  {
    name: "Anil Desai",
    role: "Co-Founder & Tech",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    quote: "Technology should make good food cheaper, not harder to get.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function AboutUs() {
  const navigate = useNavigate();
  return (
    <>
    <Header />
    <div
      style={{
        fontFamily: "var(--font-body, 'Inter', sans-serif)",
        background: "hsl(var(--background))",
        color: "hsl(var(--foreground))",
        overflowX: "hidden",
      }}
    >
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 60%",
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, hsl(140 25% 8% / 0.92) 0%, hsl(140 25% 8% / 0.55) 50%, transparent 100%)",
          }}
        />

        {/* Floating pill badge */}
        <div
          style={{
            position: "absolute",
            top: "2rem",
            right: "2.5rem",
            background: "hsl(var(--primary))",
            color: "hsl(var(--primary-foreground))",
            padding: "0.5rem 1.2rem",
            borderRadius: "999px",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          🌿 Est. 2023
        </div>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "0 2rem 5rem",
            maxWidth: "900px",
          }}
        >
          <p
            style={{
              color: "hsl(var(--accent))",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Our Story
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display, 'Inter', sans-serif)",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              color: "#fff",
              marginBottom: "1.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            From the Farm.
            <br />
            <span style={{ color: "hsl(var(--accent))" }}>Straight to You.</span>
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.78)",
              fontSize: "1.15rem",
              lineHeight: 1.7,
              maxWidth: "560px",
            }}
          >
            We started  Janaai Fresh Mart because we were tired of paying retail prices for produce
            that travelled through four middlemen before reaching our kitchen. There had to
            be a better way — and there is.
          </p>
          {/* Scroll indicator */}
          <div
            style={{
              marginTop: "2.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.8rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: "1px",
                height: "40px",
                background: "rgba(255,255,255,0.3)",
                animation: "pulse 2s infinite",
              }}
            />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section
        style={{
          background: "hsl(var(--primary))",
          padding: "3rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.1}>
              <div style={{ color: "hsl(var(--primary-foreground))" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.25rem" }}>{s.icon}</div>
                <div
                  style={{
                    fontSize: "clamp(2rem, 4vw, 2.8rem)",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ opacity: 0.8, marginTop: "0.35rem", fontSize: "0.9rem" }}>
                  {s.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── OUR STORY ─────────────────────────────────────────── */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <FadeIn>
            <div
              style={{
                position: "relative",
                borderRadius: "24px",
                overflow: "hidden",
                aspectRatio: "4/5",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1471194402529-8e0f5a675de6?w=700&q=85"
                alt="Farmer harvesting vegetables"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Floating card on image */}
              <div
                style={{
                  position: "absolute",
                  bottom: "1.5rem",
                  left: "1.5rem",
                  right: "1.5rem",
                  background: "rgba(255,255,255,0.92)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  padding: "1rem 1.25rem",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "hsl(var(--primary))",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                      flexShrink: 0,
                    }}
                  >
                    🌾
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1a2e1a" }}>
                      200+ Farmers
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#5a7a5a" }}>
                      Across Maharashtra & Karnataka
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div>
              <p
                style={{
                  color: "hsl(var(--primary))",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                Who We Are
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: "1.5rem",
                  letterSpacing: "-0.02em",
                }}
              >
                We rebuilt the vegetable supply chain — for you.
              </h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  color: "hsl(var(--muted-foreground))",
                  marginBottom: "1.25rem",
                }}
              >
                 Janaai Fresh Mart was born in 2023 from a simple observation: a tomato grown 80 km
                away passes through a mandi, two wholesalers, and a retailer before it lands
                in your bag — adding cost and losing freshness at every step.
              </p>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  color: "hsl(var(--muted-foreground))",
                  marginBottom: "2rem",
                }}
              >
                We partner directly with farmers, build cold-chain routes from farm clusters,
                and deliver bulk orders overnight. Restaurants, hostels, cloud kitchens, and
                big families all save 30–40% compared to local market prices.
              </p>

              {/* Trust badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                {["✓ FSSAI Certified", "✓ Cold Chain Logistics", "✓ No Hidden Fees"].map(
                  (b) => (
                    <span
                      key={b}
                      style={{
                        background: "hsl(var(--secondary))",
                        color: "hsl(var(--secondary-foreground))",
                        padding: "0.4rem 1rem",
                        borderRadius: "999px",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        border: "1px solid hsl(var(--border))",
                      }}
                    >
                      {b}
                    </span>
                  )
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

       {/* ── MISSION & VISION (PREMIUM) ───────────────────────────── */}
<section
  style={{
    padding: "6rem 2rem",
    maxWidth: "1100px",
    margin: "0 auto",
  }}
>
  <FadeIn>
    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
      <p
        style={{
          color: "hsl(var(--primary))",
          fontWeight: 700,
          fontSize: "0.8rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}
      >
        Our Purpose
      </p>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 4vw, 2.8rem)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
        }}
      >
        Mission & Vision that drive us
      </h2>
    </div>
  </FadeIn>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "2rem",
    }}
  >
    {/* MISSION CARD */}
    <FadeIn>
      <div
        style={{
          position: "relative",
          padding: "2.2rem",
          borderRadius: "24px",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))",
          backdropFilter: "blur(14px)",
          border: "1px solid hsl(var(--border))",
          overflow: "hidden",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow =
            "0 20px 50px rgba(0,0,0,0.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "120px",
            height: "120px",
            background: "hsl(var(--primary) / 0.15)",
            borderRadius: "50%",
            filter: "blur(40px)",
          }}
        />

        {/* Icon */}
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: "hsl(var(--primary))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.6rem",
            marginBottom: "1.2rem",
            color: "#fff",
            boxShadow: "0 8px 20px hsl(var(--primary) / 0.35)",
          }}
        >
          🎯
        </div>

        <p
          style={{
            color: "hsl(var(--primary))",
            fontWeight: 700,
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.5rem",
          }}
        >
          Our Mission
        </p>

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.5rem",
            fontWeight: 800,
            marginBottom: "0.9rem",
          }}
        >
          Simplifying Fresh Procurement
        </h3>

        <p
          style={{
            fontSize: "0.98rem",
            lineHeight: 1.8,
            color: "hsl(var(--muted-foreground))",
          }}
        >
          To simplify and modernize fresh produce procurement through
          technology, strong operational excellence, and complete
          supply-chain transparency — ensuring better prices, fresher
          produce, and fair value for both farmers and customers.
        </p>
      </div>
    </FadeIn>

    {/* VISION CARD */}
    <FadeIn delay={0.2}>
      <div
        style={{
          position: "relative",
          padding: "2.2rem",
          borderRadius: "24px",
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))",
          backdropFilter: "blur(14px)",
          border: "1px solid hsl(var(--border))",
          overflow: "hidden",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow =
            "0 20px 50px rgba(0,0,0,0.12)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            bottom: "-40px",
            left: "-40px",
            width: "120px",
            height: "120px",
            background: "hsl(var(--accent) / 0.2)",
            borderRadius: "50%",
            filter: "blur(40px)",
          }}
        />

        {/* Icon */}
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: "hsl(var(--accent))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.6rem",
            marginBottom: "1.2rem",
            color: "#fff",
            boxShadow: "0 8px 20px hsl(var(--accent) / 0.35)",
          }}
        >
          🚀
        </div>

        <p
          style={{
            color: "hsl(var(--primary))",
            fontWeight: 700,
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.5rem",
          }}
        >
          Our Vision
        </p>

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.5rem",
            fontWeight: 800,
            marginBottom: "0.9rem",
          }}
        >
          India’s Most Trusted Fresh Network
        </h3>

        <p
          style={{
            fontSize: "0.98rem",
            lineHeight: 1.8,
            color: "hsl(var(--muted-foreground))",
          }}
        >
          To become India’s most trusted and scalable farm-to-business
          fresh commerce ecosystem — empowering farmers, optimizing supply
          chains, and delivering consistent quality at scale across every city.
        </p>
      </div>
    </FadeIn>
  </div>
</section>


      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <section
        style={{
          background: "hsl(var(--secondary))",
          padding: "6rem 2rem",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p
                style={{
                  color: "hsl(var(--primary))",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                Why  Janaai Fresh Mart
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 2.8rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                }}
              >
                Three reasons everyone is switching
              </h2>
            </div>
          </FadeIn>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.15}>
                <div
                  style={{
                    background: "hsl(var(--card))",
                    borderRadius: "20px",
                    overflow: "hidden",
                    border: "1px solid hsl(var(--border))",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ position: "relative", height: "220px" }}>
                    <img
                      src={v.img}
                      alt={v.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        background: "hsl(var(--primary))",
                        color: "hsl(var(--primary-foreground))",
                        padding: "0.3rem 0.8rem",
                        borderRadius: "999px",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                      }}
                    >
                      {v.tag}
                    </div>
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                        fontWeight: 800,
                        marginBottom: "0.6rem",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {v.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        lineHeight: 1.7,
                        color: "hsl(var(--muted-foreground))",
                      }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────── */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <p
              style={{
                color: "hsl(var(--primary))",
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              The Process
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              How your order travels
            </h2>
          </div>
        </FadeIn>

        {/* Wide banner image */}
        <FadeIn delay={0.1}>
          <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              height: "320px",
              marginBottom: "3rem",
              position: "relative",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=1400&q=85"
              alt="Fresh vegetables being sorted for delivery"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(90deg, hsl(140 25% 8% / 0.7) 0%, transparent 60%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "2.5rem",
                transform: "translateY(-50%)",
                color: "#fff",
              }}
            >
              <p style={{ fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.75, marginBottom: "0.5rem" }}>
                Our promise
              </p>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.3rem, 3vw, 2rem)",
                  fontWeight: 800,
                  lineHeight: 1.25,
                  maxWidth: "380px",
                }}
              >
                Harvested today. At your door tomorrow.
              </p>
            </div>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
          }}
        >
          {[
            { step: "01", title: "Farmers Harvest", desc: "Partner farmers harvest overnight based on incoming orders." },
            { step: "02", title: "Quality Check", desc: "Our team inspects and grades every batch at the farm gate." },
            { step: "03", title: "Cold Packaged", desc: "Produce is packed in temperature-controlled boxes within hours." },
            { step: "04", title: "Delivered by Dawn", desc: "Our fleet ensures delivery before 8 AM the next morning." },
          ].map((item, i) => (
            <FadeIn key={item.step} delay={i * 0.1}>
              <div
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "16px",
                  padding: "1.5rem",
                }}
              >
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 900,
                    color: "hsl(var(--primary) / 0.18)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    marginBottom: "0.75rem",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {item.step}
                </div>
                <h4
                  style={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    marginBottom: "0.4rem",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {item.title}
                </h4>
                <p style={{ fontSize: "0.87rem", lineHeight: 1.6, color: "hsl(var(--muted-foreground))" }}>
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────────── */}
      <section
        style={{
          background: "hsl(var(--muted))",
          padding: "6rem 2rem",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p
                style={{
                  color: "hsl(var(--primary))",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                }}
              >
                The People
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 4vw, 2.8rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                Meet the team behind the mission
              </h2>
            </div>
          </FadeIn>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.15}>
                <div
                  style={{
                    background: "hsl(var(--card))",
                    borderRadius: "20px",
                    overflow: "hidden",
                    border: "1px solid hsl(var(--border))",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ position: "relative", height: "280px" }}>
                    <img
                      src={member.img}
                      alt={member.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, hsl(140 25% 8% / 0.6) 0%, transparent 50%)",
                      }}
                    />
                  </div>
                  <div style={{ padding: "1.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.15rem",
                        fontWeight: 800,
                        marginBottom: "0.2rem",
                      }}
                    >
                      {member.name}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "hsl(var(--primary))",
                        marginBottom: "0.85rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {member.role}
                    </p>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        lineHeight: 1.6,
                        color: "hsl(var(--muted-foreground))",
                        fontStyle: "italic",
                        borderLeft: "3px solid hsl(var(--primary))",
                        paddingLeft: "0.85rem",
                      }}
                    >
                      "{member.quote}"
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ───────────────────────────────────────── */}
      <section style={{ padding: "6rem 2rem", position: "relative", overflow: "hidden" }}>
        {/* Background image with overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=1600&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "hsl(var(--primary) / 0.85)",
          }}
        />

        <FadeIn>
          <div
            style={{
              position: "relative",
              zIndex: 1,
              textAlign: "center",
              maxWidth: "680px",
              margin: "0 auto",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                marginBottom: "1.25rem",
              }}
            >
              Ready to eat fresher and spend less?
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.82)",
                fontSize: "1.1rem",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
              }}
            >
              Join 5,000+ customers who switched to  Janaai Fresh Mart. First bulk order gets
              10% off — no code needed.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button
                style={{
                  background: "#fff",
                  color: "hsl(var(--primary))",
                  border: "none",
                  padding: "0.9rem 2.2rem",
                  borderRadius: "999px",
                  fontWeight: 800,
                  fontSize: "1rem",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                onClick={()=> navigate("/products")}
              >
                Start Ordering →
              </button>
              <button
                style={{
                  background: "transparent",
                  color: "#fff",
                  border: "2px solid rgba(255,255,255,0.6)",
                  padding: "0.9rem 2.2rem",
                  borderRadius: "999px",
                  fontWeight: 700,
                  fontSize: "1rem",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)")}
                onClick={()=> navigate("/contact")}
              >
                Talk to Us
              </button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CSS keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
    <SemicircleFooter />
    </>
  );
}