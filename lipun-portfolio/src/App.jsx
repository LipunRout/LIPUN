import { useState, useEffect, useRef, useCallback } from "react";

const PHOTO_HERO = "/IMG_6356.jpg";
const PHOTO_ABOUT = "/IMG_0670.JPG";
const FAVICON = "/favicon.ico";

/* ── Counting hook ── */
function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    const suffix = target.replace(/[0-9.]/g, "");
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount((eased * num).toFixed(num % 1 !== 0 ? 1 : 0) + suffix);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start]);
  return count || "0";
}

function StatCard({ value, label, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(value, 1800, visible);
  return (
    <div ref={ref} style={{ animationDelay: delay + "ms" }} className="stat-card">
      <div className="stat-num">{count}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

const data = {
  name: "Lipun Rout",
  location: "Bhubaneswar, Odisha, India",
  email: "lipunrout001@gmail.com",
  phone: "+91-7788868752",
  linkedin: "https://www.linkedin.com/in/lipun-routa564b6285",
  github: "https://github.com/LipunRout",
  summary: "Results-oriented Full-Stack Web Developer with hands-on experience building scalable MERN stack applications, RESTful APIs, and AI-integrated web platforms. Skilled in designing responsive UIs, integrating cloud databases, and delivering production-ready solutions.",
  skills: {
    "Languages": ["Java", "Python", "JavaScript", "SQL"],
    "Frontend": ["React.js", "Bootstrap", "HTML5", "CSS3", "ES6+"],
    "Backend": ["Node.js", "Express.js", "REST APIs"],
    "Databases": ["MongoDB", "MySQL", "Supabase", "Vercel"],
    "AI & Tools": ["Groq AI", "Selenium", "Git", "GitHub", "VS Code"],
    "Core Concepts": ["DSA", "OOP", "DBMS", "OS", "Networking"],
  },
  experience: [
    {
      role: "Web Development Intern",
      company: "Qveto Technologies",
      period: "Jun 2025 – Sep 2025",
      type: "Remote",
      points: [
        "Built responsive web applications using React, Bootstrap, and JavaScript.",
        "Developed RESTful APIs with Node.js and Express.js in Agile environments.",
        "Maintained modular, scalable codebase; participated in code reviews.",
      ],
    },
    {
      role: "Automation Tester Intern",
      company: "Quality Coders",
      period: "Aug 2024 – Oct 2024",
      type: "Bhubaneswar",
      points: [
        "Designed automated test scripts using Selenium with Python.",
        "Performed bug identification, defect validation, and test case documentation.",
      ],
    },
  ],
  projects: [
    {
      name: "RoutePilot",
      desc: "Career Path Guidance Platform",
      detail: "Responsive career guidance platform with structured roadmaps across IT, Non-IT, Government, and Business domains. Integrated Groq AI for intelligent career recommendations.",
      stack: ["React.js", "Node.js", "Express.js", "Supabase", "Groq AI"],
      year: "2024",
      link: "#",
      icon: "🧭",
    },
    {
      name: "ShopRadar",
      desc: "Local Store Offer Discovery",
      detail: "Enables users to discover active discounts at nearby offline stores. Full-stack MERN app with location-based filtering and offer CRUD APIs.",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      year: "2025",
      link: "https://github.com/LipunRout",
      icon: "🛍️",
    },
    {
      name: "Smart OPD",
      desc: "Hospital Queue Management",
      detail: "Digitizes patient queue and admission management with FCFS-based queue model. Real-time doctor/staff monitoring via Supabase.",
      stack: ["React.js", "Bootstrap", "Node.js", "Express.js", "Supabase"],
      year: "2026",
      link: "https://github.com/LipunRout",
      icon: "🏥",
    },
  ],
  education: [
    { degree: "Master of Computer Applications (MCA)", school: "Gandhi Engineering College, Bhubaneswar", period: "Aug 2024 – Present", score: "CGPA: 8.9" },
    { degree: "Bachelor of Computer Applications (BCA)", school: "NIIS Institute of Business Administration", period: "Jul 2021 – Aug 2024", score: "CGPA: 7.24" },
  ],
  certifications: ["Web Development — Internshala Trainings", "Java, Python & Automation Testing — Quality Coders", "HTML & CSS — KG Codings", "AI Appreciate Badge — Odisha for AI", "Cybersecurity Fundamentals"],
  achievements: ["Solved 300+ DSA problems on LeetCode & GeeksforGeeks", "Maintained 100+ day continuous streak on LeetCode", "Built & deployed 3+ production-ready AI-integrated web apps"],
};

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

function useVisible(id) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [id]);
  return v;
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [cursor, setCursor] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const words = ["Full-Stack Developer", "MERN Specialist", "AI Integrator", "Problem Solver", "DSA Enthusiast"];
  const wordIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  const visHome = useVisible("Home");
  const visAbout = useVisible("About");
  const visSkills = useVisible("Skills");
  const visExp = useVisible("Experience");
  const visProj = useVisible("Projects");
  const visEdu = useVisible("Education");
  const visContact = useVisible("Contact");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "icon"; link.href = FAVICON;
    document.head.appendChild(link);
    document.title = "Lipun Rout | Portfolio";
  }, []);

  useEffect(() => {
    const tick = () => {
      const word = words[wordIdx.current];
      if (!deleting.current) {
        setTyped(word.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === word.length) { deleting.current = true; setTimeout(tick, 1600); return; }
      } else {
        setTyped(word.slice(0, charIdx.current - 1));
        charIdx.current--;
        if (charIdx.current === 0) { deleting.current = false; wordIdx.current = (wordIdx.current + 1) % words.length; }
      }
      setTimeout(tick, deleting.current ? 45 : 85);
    };
    const t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const i = setInterval(() => setCursor(c => !c), 530);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const handler = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useEffect(() => {
    const handler = () => {
      for (const sec of [...NAV].reverse()) {
        const el = document.getElementById(sec);
        if (el && el.getBoundingClientRect().top <= 90) { setActive(sec); break; }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  const d = dark;
  const bg = d ? "#0d0d0d" : "#fafafa";
  const surface = d ? "#161616" : "#ffffff";
  const border = d ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)";
  const text = d ? "#f0ece8" : "#1a1a1a";
  const textMuted = d ? "#7a7060" : "#8a8070";
  const red = "#e63946";
  const redDark = "#c1121f";

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Lato:wght@300;400;700;900&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-thumb { background:${red}; border-radius:2px; }
    body { font-family:'Lato',sans-serif; cursor:none; }

    /* Custom cursor */
    .cursor-dot {
      width:8px; height:8px; background:${red};
      border-radius:50%; position:fixed; pointer-events:none;
      z-index:9999; transform:translate(-50%,-50%);
      transition:transform 0.1s ease;
    }
    .cursor-ring {
      width:36px; height:36px; border:1.5px solid ${red}99;
      border-radius:50%; position:fixed; pointer-events:none;
      z-index:9998; transform:translate(-50%,-50%);
      transition:left 0.12s ease, top 0.12s ease, width 0.2s, height 0.2s, border-color 0.2s;
    }
    .cursor-ring.big { width:60px; height:60px; border-color:${red}; }

    /* Animations */
    @keyframes fadeUp { from{opacity:0;transform:translateY(36px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes float { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-14px) rotate(1deg)} }
    @keyframes scanline { 0%{top:-8%} 100%{top:108%} }
    @keyframes glowPulse { 0%,100%{box-shadow:0 0 20px ${red}44,0 0 40px ${red}22} 50%{box-shadow:0 0 40px ${red}88,0 0 80px ${red}44} }
    @keyframes slideIn { from{opacity:0;transform:translateX(-24px)} to{opacity:1;transform:translateX(0)} }
    @keyframes popIn { from{opacity:0;transform:scale(0.88)} to{opacity:1;transform:scale(1)} }
    @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes borderFlow {
      0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%}
    }
    @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }

    .fade-up { opacity:0; animation:fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) forwards; }
    .d1{animation-delay:0.05s} .d2{animation-delay:0.2s} .d3{animation-delay:0.35s} .d4{animation-delay:0.5s} .d5{animation-delay:0.65s}
    
    .section-in { opacity:0; transform:translateY(32px); transition:opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1); }
    .section-in.vis { opacity:1; transform:none; }
    .slide-in { opacity:0; transform:translateX(-28px); transition:opacity 0.6s ease, transform 0.6s ease; }
    .slide-in.vis { opacity:1; transform:none; }

    /* Stats */
    .stat-card {
      text-align:left; padding:1.2rem 1.5rem;
      border:1px solid ${border}; border-radius:2px;
      background:${surface};
      transition:transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
      cursor:default; position:relative; overflow:hidden;
    }
    .stat-card::before {
      content:''; position:absolute; inset:0;
      background:linear-gradient(135deg,${red}0a,transparent);
      opacity:0; transition:opacity 0.3s;
    }
    .stat-card:hover { transform:translateY(-6px) scale(1.03); border-color:${red}66; box-shadow:0 16px 40px ${red}22; }
    .stat-card:hover::before { opacity:1; }
    .stat-num {
      font-family:'Playfair Display',serif; font-weight:900;
      font-size:2.4rem; color:${red}; line-height:1;
      margin-bottom:4px;
    }
    .stat-label { color:${textMuted}; font-size:0.68rem; letter-spacing:2.5px; text-transform:uppercase; }

    /* Nav link */
    .nav-link { position:relative; padding-bottom:3px; }
    .nav-link::after { content:''; position:absolute; bottom:0; left:0; width:0; height:1.5px; background:${red}; transition:width 0.3s ease; }
    .nav-link:hover::after, .nav-link.on::after { width:100%; }

    /* Buttons */
    .red-btn {
      background:${red}; color:#fff; border:none; padding:13px 30px;
      border-radius:2px; cursor:none; font-family:'Lato',sans-serif;
      font-weight:700; letter-spacing:1.5px; text-transform:uppercase; font-size:0.78rem;
      position:relative; overflow:hidden;
      transition:transform 0.25s ease, box-shadow 0.25s ease;
      text-decoration:none; display:inline-block;
    }
    .red-btn::after {
      content:''; position:absolute; inset:0;
      background:linear-gradient(120deg,transparent 30%,rgba(255,255,255,0.25),transparent 70%);
      transform:translateX(-120%); transition:transform 0.5s ease;
    }
    .red-btn:hover { transform:translateY(-3px); box-shadow:0 12px 32px ${red}55; }
    .red-btn:hover::after { transform:translateX(120%); }

    .ghost-btn {
      background:transparent; color:${text}; border:1.5px solid ${border};
      padding:13px 30px; border-radius:2px; cursor:none;
      font-family:'Lato',sans-serif; font-weight:400;
      letter-spacing:1.5px; text-transform:uppercase; font-size:0.78rem;
      text-decoration:none; display:inline-block;
      transition:border-color 0.25s, color 0.25s, transform 0.25s;
    }
    .ghost-btn:hover { border-color:${red}; color:${red}; transform:translateY(-3px); }

    /* Skill card */
    .skill-card {
      background:${surface}; border:1px solid ${border}; border-radius:2px;
      padding:1.4rem; position:relative; overflow:hidden;
      transition:transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .skill-card:hover { transform:translateY(-5px); border-color:${red}55; box-shadow:0 12px 36px ${red}18; }
    .skill-card::before {
      content:''; position:absolute; top:0; left:0; right:0; height:2px;
      background:linear-gradient(90deg,${red},${redDark}); transform:scaleX(0); transform-origin:left;
      transition:transform 0.35s ease;
    }
    .skill-card:hover::before { transform:scaleX(1); }

    .skill-tag {
      display:inline-block; padding:5px 13px; border:1px solid ${border};
      border-radius:1px; font-size:0.74rem; letter-spacing:0.5px; margin:3px;
      transition:all 0.22s ease; cursor:default; color:${textMuted};
    }
    .skill-tag:hover { border-color:${red}; color:${red}; background:${red}0f; transform:scale(1.05); }

    /* Experience card */
    .exp-card {
      background:${surface}; border:1px solid ${border};
      border-left:3px solid ${red}33; border-radius:0 2px 2px 0; padding:2rem;
      transition:border-left-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
      position:relative; overflow:hidden;
    }
    .exp-card::after {
      content:''; position:absolute; inset:0;
      background:linear-gradient(135deg,${red}06,transparent 60%);
      opacity:0; transition:opacity 0.3s;
    }
    .exp-card:hover { border-left-color:${red}; box-shadow:0 8px 32px ${red}15; transform:translateX(4px); }
    .exp-card:hover::after { opacity:1; }

    /* Project card */
    .proj-card {
      background:${surface}; border:1px solid ${border}; border-radius:2px;
      padding:2rem; position:relative; overflow:hidden; cursor:none;
      transition:transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.35s ease;
    }
    .proj-card:hover { transform:translateY(-10px) scale(1.01); border-color:${red}55; box-shadow:0 24px 60px ${red}25; }
    .proj-card .proj-glow {
      position:absolute; inset:0;
      background:radial-gradient(circle at var(--mx,50%) var(--my,50%), ${red}12 0%, transparent 65%);
      opacity:0; transition:opacity 0.3s;
    }
    .proj-card:hover .proj-glow { opacity:1; }
    .proj-top-bar { position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,${red},${redDark}); transform:scaleX(0); transform-origin:left; transition:transform 0.4s ease; }
    .proj-card:hover .proj-top-bar { transform:scaleX(1); }
    .proj-icon {
      font-size:2rem; margin-bottom:0.75rem;
      transition:transform 0.3s ease;
      display:inline-block;
    }
    .proj-card:hover .proj-icon { transform:scale(1.2) rotate(-5deg); }

    /* Photo */
    .hero-photo {
      transition:transform 0.4s ease, box-shadow 0.4s ease;
    }
    .hero-photo:hover { transform:scale(1.02) rotate(1deg); box-shadow:0 32px 80px ${red}40 !important; }

    /* Floating photo */
    .float-photo { animation:float 7s ease-in-out infinite; }

    /* Scanline effect on photo */
    .photo-scan::after {
      content:''; position:absolute; left:0; right:0; height:8%; 
      background:linear-gradient(to bottom,transparent,${red}18,transparent);
      animation:scanline 3s linear infinite; pointer-events:none;
    }

    /* Marquee */
    .marquee-wrap { overflow:hidden; border-top:1px solid ${border}; border-bottom:1px solid ${border}; padding:12px 0; margin:3rem 0; }
    .marquee-inner { display:flex; gap:3rem; animation:marquee 18s linear infinite; white-space:nowrap; width:max-content; }

    /* Glow on name */
    .name-glow { text-shadow:0 0 60px ${red}30; }

    /* Education card */
    .edu-card {
      background:${surface}; border:1px solid ${border}; border-radius:2px;
      padding:1.75rem; display:flex; justify-content:space-between;
      flex-wrap:wrap; gap:1rem; align-items:center;
      transition:transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .edu-card:hover { transform:translateY(-4px); border-color:${red}55; box-shadow:0 12px 36px ${red}18; }

    /* Cert pill */
    .cert-pill {
      padding:7px 16px; border:1px solid ${border}; border-radius:1px;
      font-size:0.76rem; letter-spacing:0.3px; display:inline-block; margin:4px;
      transition:all 0.25s ease; color:${textMuted}; cursor:default;
    }
    .cert-pill:hover { border-color:${red}; color:${red}; background:${red}0d; transform:translateY(-2px); }

    /* Contact input */
    .contact-link {
      display:flex; align-items:center; gap:0.75rem; padding:1.1rem 1.5rem;
      border:1px solid ${border}; border-radius:2px; background:${surface};
      text-decoration:none; color:${textMuted};
      transition:all 0.3s ease; font-size:0.84rem; letter-spacing:0.5px;
    }
    .contact-link:hover { border-color:${red}; color:${red}; transform:translateX(6px); box-shadow:0 8px 24px ${red}18; }
    .contact-link .arrow { margin-left:auto; opacity:0; transform:translateX(-8px); transition:all 0.3s ease; }
    .contact-link:hover .arrow { opacity:1; transform:translateX(0); }

    /* Divider */
    .red-divider { height:1px; background:linear-gradient(90deg,transparent,${red},transparent); margin:0.5rem 0 2rem; border:none; }

    /* Section label */
    .sec-label { color:${red}; font-size:0.72rem; letter-spacing:4px; text-transform:uppercase; margin-bottom:0.5rem; display:flex; align-items:center; gap:8px; }
    .sec-label span { width:24px; height:1px; background:${red}; display:inline-block; }
    .sec-title { font-family:'Playfair Display',serif; font-weight:700; font-size:clamp(1.8rem,4vw,2.8rem); margin-bottom:2.5rem; }
    .sec-title em { color:${red}; font-style:italic; }

    @media(max-width:640px){
      .hide-mobile{display:none!important;}
      .stat-num{font-size:1.8rem;}
    }
  `;

  return (
    <div style={{ background:bg, color:text, minHeight:"100vh", transition:"background 0.4s,color 0.4s" }}>
      <style>{css}</style>

      {/* Custom cursor */}
      <div className="cursor-dot" style={{ left:mousePos.x, top:mousePos.y }} />
      <div className={`cursor-ring ${hoveredProject !== null ? "big" : ""}`} style={{ left:mousePos.x, top:mousePos.y }} />

      {/* NAV */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:100,
        background: d?"rgba(13,13,13,0.93)":"rgba(250,250,250,0.93)",
        backdropFilter:"blur(24px)", borderBottom:`1px solid ${border}`,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"0 clamp(1rem,5vw,4rem)", height:"58px",
      }}>
        <div style={{ display:"flex",alignItems:"center",gap:"8px" }}>
          <img src={FAVICON} style={{ width:24,height:24,objectFit:"contain" }} alt="logo" />
          <span style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.1rem",color:red }}>Lipun.</span>
        </div>
        <div style={{ display:"flex",gap:"1.6rem",alignItems:"center" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => scrollTo(n)} className={`nav-link hide-mobile ${active===n?"on":""}`} style={{
              background:"none",border:"none",cursor:"none",
              color:active===n?red:textMuted,
              fontFamily:"'Lato',sans-serif",fontSize:"0.76rem",letterSpacing:"1.2px",
              textTransform:"uppercase",fontWeight:active===n?700:400,
            }}>{n}</button>
          ))}
          <button onClick={()=>setDark(!d)} style={{
            background:"none",border:`1px solid ${border}`,borderRadius:"2px",
            padding:"5px 13px",cursor:"none",color:textMuted,
            fontFamily:"'Lato',sans-serif",fontSize:"0.7rem",letterSpacing:"1px",
            transition:"border-color 0.2s,color 0.2s",
          }}
          onMouseEnter={e=>{e.target.style.borderColor=red;e.target.style.color=red;}}
          onMouseLeave={e=>{e.target.style.borderColor=border;e.target.style.color=textMuted;}}
          >{d?"LIGHT":"DARK"}</button>
          <button onClick={()=>setMenuOpen(!menuOpen)} style={{ background:"none",border:"none",cursor:"none",color:text,fontSize:"1.2rem" }}>☰</button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{ position:"fixed",top:"58px",left:0,right:0,zIndex:99,background:d?"rgba(13,13,13,0.97)":"rgba(250,250,250,0.97)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${border}`,padding:"1.5rem 2rem 2rem",display:"flex",flexDirection:"column",gap:"1rem" }}>
          {NAV.map(n=>(
            <button key={n} onClick={()=>scrollTo(n)} style={{ background:"none",border:"none",cursor:"none",color:active===n?red:text,fontFamily:"'Lato',sans-serif",fontSize:"1rem",letterSpacing:"2px",textTransform:"uppercase",textAlign:"left",padding:"0.4rem 0",borderBottom:`1px solid ${border}` }}>{n}</button>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="Home" style={{ minHeight:"100vh",display:"flex",alignItems:"center",padding:"80px clamp(1.5rem,7vw,7rem) 4rem",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,backgroundImage:`radial-gradient(ellipse at 65% 45%, ${red}14 0%, transparent 55%)`,pointerEvents:"none" }} />
        <div style={{ position:"absolute",bottom:"-20%",left:"-10%",width:"60vw",height:"60vw",borderRadius:"50%",background:d?"#180808":"#fff0f0",filter:"blur(120px)",opacity:0.5,pointerEvents:"none" }} />

        <div style={{ maxWidth:"1200px",width:"100%",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"3rem",flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 380px",minWidth:0 }}>
            <p className="fade-up d1 sec-label" style={{ marginBottom:"1rem" }}><span></span> Based in Odisha, India</p>
            <h1 className={`fade-up d2 name-glow`} style={{ fontFamily:"'Playfair Display',serif",fontWeight:900,fontSize:"clamp(3rem,7.5vw,6rem)",lineHeight:1,letterSpacing:"-2px",marginBottom:"0.75rem" }}>
              Lipun<br /><em style={{ color:red,fontStyle:"italic" }}>Rout.</em>
            </h1>
            <div className="fade-up d2" style={{ fontSize:"clamp(1rem,2vw,1.2rem)",color:textMuted,marginBottom:"1.5rem",minHeight:"2em",letterSpacing:"0.3px",fontWeight:300 }}>
              <span style={{ color:red,fontFamily:"'Playfair Display',serif",fontStyle:"italic" }}>// </span>
              {typed}<span style={{ opacity:cursor?1:0,color:red,fontWeight:300 }}>|</span>
            </div>
            <p className="fade-up d3" style={{ color:textMuted,fontSize:"0.9rem",lineHeight:1.95,maxWidth:"490px",marginBottom:"2rem" }}>{data.summary}</p>
            <div className="fade-up d4" style={{ display:"flex",gap:"1rem",flexWrap:"wrap",marginBottom:"2.5rem" }}>
              <button className="red-btn" onClick={()=>scrollTo("Projects")} onMouseEnter={()=>setHoveredProject("btn")} onMouseLeave={()=>setHoveredProject(null)}>View Projects</button>
              <a href={`mailto:${data.email}`} className="ghost-btn">Hire Me</a>
            </div>
            {/* Stats */}
            <div className="fade-up d5" style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.75rem",maxWidth:"420px" }}>
              <StatCard value="300+" label="DSA Solved" delay={0} />
              <StatCard value="3+" label="Live Apps" delay={150} />
              <StatCard value="8.9" label="MCA CGPA" delay={300} />
            </div>
          </div>

          {/* Photo */}
          <div className="fade-up d3" style={{ flex:"0 0 auto",display:"flex",justifyContent:"center" }}>
            <div className="float-photo" style={{ position:"relative" }}>
              <div className="hero-photo photo-scan" style={{ width:"clamp(230px,28vw,350px)",height:"clamp(290px,36vw,450px)",borderRadius:"3px",overflow:"hidden",border:`2px solid ${red}44`,boxShadow:`0 24px 64px ${red}33`,position:"relative" }}>
                <img src={PHOTO_HERO} alt="Lipun Rout" style={{ width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top",display:"block",transition:"transform 0.6s ease" }}
                  onMouseEnter={e=>e.target.style.transform="scale(1.05)"}
                  onMouseLeave={e=>e.target.style.transform="scale(1)"}
                />
                <div style={{ position:"absolute",inset:0,background:`linear-gradient(to top,${bg} 0%,transparent 35%)` }} />
              </div>
              {/* Animated corner frames */}
              <div style={{ position:"absolute",bottom:-14,right:-14,width:70,height:70,borderBottom:`2px solid ${red}`,borderRight:`2px solid ${red}`,zIndex:-1 }} />
              <div style={{ position:"absolute",top:-14,left:-14,width:70,height:70,borderTop:`2px solid ${red}66`,borderLeft:`2px solid ${red}66`,zIndex:-1 }} />
              {/* Rotating ring */}
              <div style={{ position:"absolute",inset:-16,border:`1px dashed ${red}33`,borderRadius:"4px",animation:"spinSlow 20s linear infinite",pointerEvents:"none" }} />
              {/* Badge */}
              <div style={{ position:"absolute",bottom:28,left:-24,background:red,color:"#fff",padding:"8px 16px",borderRadius:"2px",fontFamily:"'Lato',sans-serif",fontSize:"0.7rem",letterSpacing:"1.5px",textTransform:"uppercase",fontWeight:700,boxShadow:`0 8px 28px ${red}55` }}>
                MCA @ GEC ✦
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position:"absolute",bottom:"2rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",color:textMuted,fontSize:"0.68rem",letterSpacing:"2px",textTransform:"uppercase" }}>
          <span>Scroll</span>
          <div style={{ width:"1px",height:"40px",background:`linear-gradient(to bottom,${red},transparent)`,animation:"float 1.5s ease-in-out infinite" }} />
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-inner">
          {["React.js","Node.js","MongoDB","Express.js","Supabase","Groq AI","Selenium","Python","Java","JavaScript","MERN Stack","REST APIs","React.js","Node.js","MongoDB","Express.js","Supabase","Groq AI","Selenium","Python","Java","JavaScript","MERN Stack","REST APIs"].map((s,i)=>(
            <span key={i} style={{ color:i%3===0?red:textMuted,fontSize:"0.78rem",letterSpacing:"2px",textTransform:"uppercase",fontWeight:i%3===0?700:400 }}>
              {s} <span style={{ color:red,margin:"0 0.5rem" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="About" style={{ padding:"6rem clamp(1.5rem,7vw,7rem)",background:d?"#111":"#f5f5f5" }}>
        <div style={{ maxWidth:"1100px",margin:"0 auto",display:"flex",alignItems:"center",gap:"4rem",flexWrap:"wrap" }} className={`section-in ${visAbout?"vis":""}`}>
          <div style={{ flex:"0 0 auto",position:"relative" }}>
            <div style={{ width:"clamp(190px,22vw,270px)",height:"clamp(240px,28vw,340px)",borderRadius:"2px",overflow:"hidden",border:`1px solid ${border}`,position:"relative",transition:"box-shadow 0.4s,transform 0.4s" }}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow=`0 24px 60px ${red}33`;e.currentTarget.style.transform="scale(1.02) rotate(-1deg)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="none";}}>
              <img src={PHOTO_ABOUT} alt="Lipun" style={{ width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top" }} />
              <div style={{ position:"absolute",inset:0,background:`linear-gradient(to top,${d?"#111":"#f5f5f5"} 0%,transparent 40%)` }} />
            </div>
            <div style={{ position:"absolute",inset:-10,border:`1px solid ${red}22`,borderRadius:"2px",pointerEvents:"none" }} />
          </div>
          <div style={{ flex:"1 1 320px",minWidth:0 }}>
            <p className="sec-label"><span></span> About Me</p>
            <h2 className="sec-title">Passionate about <em>crafting</em><br/>digital experiences</h2>
            <hr className="red-divider" />
            <p style={{ color:textMuted,lineHeight:1.95,fontSize:"0.9rem",marginBottom:"1.25rem" }}>{data.summary}</p>
            <p style={{ color:textMuted,lineHeight:1.95,fontSize:"0.9rem",marginBottom:"2rem" }}>Currently pursuing MCA at GEC with <span style={{ color:red,fontWeight:700 }}>8.9 CGPA</span>. Over <span style={{ color:red,fontWeight:700 }}>300+ DSA problems</span> solved and counting — and I love building products that make real impact.</p>
            <div style={{ display:"flex",gap:"1rem",flexWrap:"wrap" }}>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="red-btn" style={{ fontSize:"0.76rem" }}>LinkedIn ↗</a>
              <a href={data.github} target="_blank" rel="noreferrer" className="ghost-btn" style={{ fontSize:"0.76rem" }}>GitHub ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="Skills" style={{ padding:"6rem clamp(1.5rem,7vw,7rem)" }}>
        <div style={{ maxWidth:"1000px",margin:"0 auto" }} className={`section-in ${visSkills?"vis":""}`}>
          <p className="sec-label"><span></span> Technical Skills</p>
          <h2 className="sec-title">What I <em>work with</em></h2>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1.1rem" }}>
            {Object.entries(data.skills).map(([cat,items])=>(
              <div key={cat} className="skill-card">
                <div style={{ color:red,fontSize:"0.68rem",letterSpacing:"3px",textTransform:"uppercase",marginBottom:"1rem",fontWeight:700,display:"flex",alignItems:"center",gap:"8px" }}>
                  <span style={{ width:14,height:1,background:red,display:"inline-block" }}></span>{cat}
                </div>
                <div>{items.map(sk=><span key={sk} className="skill-tag">{sk}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="Experience" style={{ padding:"6rem clamp(1.5rem,7vw,7rem)",background:d?"#111":"#f5f5f5" }}>
        <div style={{ maxWidth:"900px",margin:"0 auto" }} className={`section-in ${visExp?"vis":""}`}>
          <p className="sec-label"><span></span> Experience</p>
          <h2 className="sec-title">Where I've <em>contributed</em></h2>
          {data.experience.map((ex,i)=>(
            <div key={i} className="exp-card" style={{ marginBottom:"1.25rem" }}>
              <div style={{ display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.5rem",marginBottom:"1rem" }}>
                <div>
                  <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.2rem",marginBottom:"3px" }}>{ex.role}</div>
                  <div style={{ color:red,fontSize:"0.82rem",letterSpacing:"0.5px" }}>{ex.company}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ color:textMuted,fontSize:"0.75rem" }}>{ex.period}</div>
                  <div style={{ color:textMuted,fontSize:"0.72rem",marginTop:"3px" }}>{ex.type}</div>
                </div>
              </div>
              <ul style={{ paddingLeft:0,listStyle:"none" }}>
                {ex.points.map((p,j)=>(
                  <li key={j} style={{ color:textMuted,fontSize:"0.85rem",lineHeight:1.85,marginBottom:"6px",paddingLeft:"1rem",borderLeft:`2px solid ${red}33`,transition:"border-color 0.2s,color 0.2s",cursor:"default" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderLeftColor=red;e.currentTarget.style.color=text;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderLeftColor=`${red}33`;e.currentTarget.style.color=textMuted;}}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="Projects" style={{ padding:"6rem clamp(1.5rem,7vw,7rem)" }}>
        <div style={{ maxWidth:"1100px",margin:"0 auto" }} className={`section-in ${visProj?"vis":""}`}>
          <p className="sec-label"><span></span> Projects</p>
          <h2 className="sec-title">Things I've <em>built</em></h2>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:"1.5rem" }}>
            {data.projects.map((p,i)=>(
              <div key={i} className="proj-card"
                onMouseEnter={()=>setHoveredProject(i)}
                onMouseLeave={()=>setHoveredProject(null)}
                onMouseMove={e=>{
                  const r=e.currentTarget.getBoundingClientRect();
                  const mx=((e.clientX-r.left)/r.width*100).toFixed(1);
                  const my=((e.clientY-r.top)/r.height*100).toFixed(1);
                  e.currentTarget.style.setProperty("--mx",mx+"%");
                  e.currentTarget.style.setProperty("--my",my+"%");
                }}>
                <div className="proj-glow" />
                <div className="proj-top-bar" />
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.5rem" }}>
                  <span className="proj-icon">{p.icon}</span>
                  <div style={{ display:"flex",alignItems:"center",gap:"0.75rem" }}>
                    <span style={{ color:red,fontSize:"0.68rem",letterSpacing:"3px",textTransform:"uppercase",fontWeight:700 }}>{p.year}</span>
                    <a href={p.link} target="_blank" rel="noreferrer" style={{ color:textMuted,fontSize:"1.1rem",textDecoration:"none",transition:"color 0.2s,transform 0.2s",display:"inline-block" }}
                      onMouseEnter={e=>{e.target.style.color=red;e.target.style.transform="translate(2px,-2px)";}}
                      onMouseLeave={e=>{e.target.style.color=textMuted;e.target.style.transform="none";}}>↗</a>
                  </div>
                </div>
                <h3 style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.4rem",marginBottom:"0.3rem" }}>{p.name}</h3>
                <p style={{ color:red,fontSize:"0.76rem",letterSpacing:"0.5px",marginBottom:"0.9rem" }}>{p.desc}</p>
                <p style={{ color:textMuted,fontSize:"0.83rem",lineHeight:1.85,marginBottom:"1.5rem" }}>{p.detail}</p>
                <div>{p.stack.map(s=><span key={s} className="skill-tag" style={{ borderColor:`${red}22` }}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="Education" style={{ padding:"6rem clamp(1.5rem,7vw,7rem)",background:d?"#111":"#f5f5f5" }}>
        <div style={{ maxWidth:"900px",margin:"0 auto" }} className={`section-in ${visEdu?"vis":""}`}>
          <p className="sec-label"><span></span> Education</p>
          <h2 className="sec-title">My <em>academic</em> journey</h2>
          {data.education.map((e,i)=>(
            <div key={i} className="edu-card" style={{ marginBottom:"1rem" }}>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.05rem",marginBottom:"4px" }}>{e.degree}</div>
                <div style={{ color:red,fontSize:"0.82rem" }}>{e.school}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ color:textMuted,fontSize:"0.75rem",marginBottom:"4px" }}>{e.period}</div>
                <div style={{ color:red,fontWeight:700,fontSize:"0.88rem" }}>{e.score}</div>
              </div>
            </div>
          ))}

          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"2rem",marginTop:"3rem" }}>
            <div>
              <h3 style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.15rem",marginBottom:"1.25rem",color:red }}>🏆 Achievements</h3>
              {data.achievements.map((a,i)=>(
                <div key={i} style={{ display:"flex",gap:"0.75rem",marginBottom:"0.9rem",alignItems:"flex-start",transition:"transform 0.2s",cursor:"default" }}
                  onMouseEnter={e=>e.currentTarget.style.transform="translateX(4px)"}
                  onMouseLeave={e=>e.currentTarget.style.transform="none"}>
                  <span style={{ color:red,flexShrink:0,marginTop:"3px",fontSize:"0.65rem" }}>▸</span>
                  <span style={{ color:textMuted,fontSize:"0.84rem",lineHeight:1.75 }}>{a}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontFamily:"'Playfair Display',serif",fontWeight:700,fontSize:"1.15rem",marginBottom:"1.25rem",color:red }}>📜 Certifications</h3>
              <div>{data.certifications.map((c,i)=><span key={i} className="cert-pill">{c}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="Contact" style={{ padding:"6rem clamp(1.5rem,7vw,7rem) 8rem" }}>
        <div style={{ maxWidth:"680px",margin:"0 auto",textAlign:"center" }} className={`section-in ${visContact?"vis":""}`}>
          <p className="sec-label" style={{ justifyContent:"center" }}><span></span> Let's Talk</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif",fontWeight:900,fontStyle:"italic",fontSize:"clamp(2.2rem,5vw,3.8rem)",marginBottom:"1rem",lineHeight:1.1 }}>
            Let's build something <span style={{ color:red }}>great.</span>
          </h2>
          <hr className="red-divider" style={{ maxWidth:"120px",margin:"0 auto 2rem" }} />
          <p style={{ color:textMuted,fontSize:"0.9rem",lineHeight:1.95,maxWidth:"460px",margin:"0 auto 2.5rem" }}>Open to internships, collaborations, and full-time opportunities. Let's connect and create together!</p>

          <div style={{ display:"flex",flexDirection:"column",gap:"0.75rem",marginBottom:"2.5rem",textAlign:"left" }}>
            <a href={`mailto:${data.email}`} className="contact-link"><span>✉</span><span>{data.email}</span><span className="arrow">→</span></a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-link"><span>in</span><span>linkedin.com/in/lipun-rout</span><span className="arrow">→</span></a>
            <a href={data.github} target="_blank" rel="noreferrer" className="contact-link"><span>⌥</span><span>github.com/LipunRout</span><span className="arrow">→</span></a>
            <div className="contact-link" style={{ cursor:"default" }}><span>📍</span><span>{data.location}</span></div>
          </div>
          <div style={{ display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap" }}>
            <a href={`mailto:${data.email}`} className="red-btn" style={{ textDecoration:"none",fontSize:"0.78rem" }}>Send Email</a>
            <a href={data.github} target="_blank" rel="noreferrer" className="ghost-btn" style={{ fontSize:"0.78rem" }}>GitHub Profile</a>
          </div>
        </div>
      </section>

      <footer style={{ borderTop:`1px solid ${border}`,padding:"1.5rem clamp(1.5rem,7vw,7rem)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"0.5rem",color:textMuted,fontSize:"0.7rem",letterSpacing:"0.5px" }}>
        <span>© 2025 <span style={{ color:red,fontFamily:"'Playfair Display',serif",fontStyle:"italic" }}>Lipun Rout</span>. All rights reserved.</span>
        <span>Crafted with React &amp; ❤</span>
      </footer>
    </div>
  );
}