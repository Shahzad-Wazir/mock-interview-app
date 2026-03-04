import { useState, useEffect, useRef } from "react";

const FIELDS = [
  { id: "frontend", label: "Frontend Dev", icon: "⚡", color: "#00D4FF", topics: ["React", "CSS", "JavaScript", "TypeScript", "Performance"] },
  { id: "backend", label: "Backend Dev", icon: "🛠", color: "#FF6B35", topics: ["Node.js", "APIs", "Databases", "Authentication", "Caching"] },
  { id: "ml", label: "Machine Learning", icon: "🧠", color: "#A855F7", topics: ["Supervised Learning", "Neural Networks", "Feature Engineering", "NLP"] },
  { id: "dsa", label: "DSA", icon: "📊", color: "#10B981", topics: ["Arrays", "Trees", "Dynamic Programming", "Graphs", "Sorting"] },
  { id: "devops", label: "DevOps & Cloud", icon: "☁️", color: "#F59E0B", topics: ["Docker", "CI/CD", "Kubernetes", "AWS", "Monitoring"] },
  { id: "datascience", label: "Data Science", icon: "🔬", color: "#EC4899", topics: ["Statistics", "Pandas", "Visualization", "SQL", "A/B Testing"] },
  { id: "android", label: "Android Dev", icon: "📱", color: "#84CC16", topics: ["Kotlin", "Jetpack Compose", "Lifecycle", "Room DB", "APIs"] },
  { id: "system", label: "System Design", icon: "🏗", color: "#06B6D4", topics: ["Scalability", "Load Balancing", "CAP Theorem", "Microservices"] },
];

const QUESTION_BANK = {
  frontend: [
    { q: "Explain the difference between let, const, and var in JavaScript. When would you use each?", topic: "JavaScript", difficulty: "Easy" },
    { q: "What is the Virtual DOM in React and how does it improve performance?", topic: "React", difficulty: "Medium" },
    { q: "Describe CSS Box Model and explain the difference between box-sizing content-box and border-box.", topic: "CSS", difficulty: "Easy" },
    { q: "What are React Hooks? Explain useEffect with a real-world use case and its cleanup function.", topic: "React", difficulty: "Medium" },
    { q: "How would you optimize a React app that is rendering slowly? List at least 4 strategies.", topic: "Performance", difficulty: "Hard" },
    { q: "Explain event delegation in JavaScript. Why is it useful?", topic: "JavaScript", difficulty: "Medium" },
    { q: "What is TypeScript and what advantages does it provide over plain JavaScript?", topic: "TypeScript", difficulty: "Easy" },
  ],
  backend: [
    { q: "What is the difference between REST and GraphQL APIs? When would you prefer one over the other?", topic: "APIs", difficulty: "Medium" },
    { q: "Explain database indexing. What are its benefits and potential drawbacks?", topic: "Databases", difficulty: "Medium" },
    { q: "How does JWT authentication work? Describe the full flow from login to protected route access.", topic: "Authentication", difficulty: "Hard" },
    { q: "What is the N+1 query problem in ORM frameworks and how do you solve it?", topic: "Databases", difficulty: "Hard" },
    { q: "Explain the difference between SQL and NoSQL databases. Give examples of when to use each.", topic: "Databases", difficulty: "Easy" },
    { q: "What is Redis and how would you use it for caching in a Node.js application?", topic: "Caching", difficulty: "Medium" },
    { q: "Describe the middleware pattern in Express.js with a practical example.", topic: "Node.js", difficulty: "Medium" },
  ],
  ml: [
    { q: "Explain overfitting and underfitting. How do you detect and prevent them?", topic: "Model Evaluation", difficulty: "Medium" },
    { q: "What is the difference between supervised, unsupervised, and reinforcement learning?", topic: "Supervised Learning", difficulty: "Easy" },
    { q: "Explain backpropagation in neural networks. How does gradient descent work?", topic: "Neural Networks", difficulty: "Hard" },
    { q: "What is feature engineering? Give 3 examples of transformations you would apply to raw data.", topic: "Feature Engineering", difficulty: "Medium" },
    { q: "Explain the attention mechanism in transformers. Why was it a breakthrough in NLP?", topic: "NLP", difficulty: "Hard" },
    { q: "How would you handle an imbalanced dataset? List at least 3 techniques.", topic: "Model Evaluation", difficulty: "Medium" },
    { q: "What metrics would you use to evaluate a binary classification model?", topic: "Model Evaluation", difficulty: "Easy" },
  ],
  dsa: [
    { q: "Explain the time complexity of binary search. Implement it and walk through its logic.", topic: "Sorting", difficulty: "Easy" },
    { q: "What is a balanced BST? Why is balance important and how does AVL tree maintain it?", topic: "Trees", difficulty: "Hard" },
    { q: "Explain dynamic programming with the coin change problem as an example.", topic: "Dynamic Programming", difficulty: "Hard" },
    { q: "How does BFS differ from DFS? Give a real-world use case for each.", topic: "Graphs", difficulty: "Medium" },
    { q: "What is the two-pointer technique? Solve find pair with given sum in sorted array.", topic: "Arrays", difficulty: "Medium" },
    { q: "Explain quicksort average and worst-case complexity. When does worst case occur?", topic: "Sorting", difficulty: "Medium" },
    { q: "What is memoization and how does it differ from tabulation in DP?", topic: "Dynamic Programming", difficulty: "Medium" },
  ],
  devops: [
    { q: "What is Docker and how does containerization differ from virtualization?", topic: "Docker", difficulty: "Easy" },
    { q: "Explain a complete CI/CD pipeline. What stages would you include for a production app?", topic: "CI/CD", difficulty: "Medium" },
    { q: "What is Kubernetes and what problem does it solve beyond Docker?", topic: "Kubernetes", difficulty: "Hard" },
    { q: "How would you set up auto-scaling on AWS for a high-traffic web application?", topic: "AWS", difficulty: "Hard" },
    { q: "What is infrastructure as code? Compare Terraform and Ansible.", topic: "CI/CD", difficulty: "Medium" },
    { q: "How do you monitor a production system? What metrics matter most?", topic: "Monitoring", difficulty: "Medium" },
    { q: "Explain blue-green deployment vs canary releases.", topic: "CI/CD", difficulty: "Hard" },
  ],
  datascience: [
    { q: "Explain the Central Limit Theorem and why it matters in statistics.", topic: "Statistics", difficulty: "Medium" },
    { q: "How would you design an A/B test from scratch? What pitfalls would you avoid?", topic: "A/B Testing", difficulty: "Hard" },
    { q: "Explain GROUP BY and window functions in SQL with examples.", topic: "SQL", difficulty: "Medium" },
    { q: "How do you handle missing data in a pandas DataFrame? List multiple strategies.", topic: "Pandas", difficulty: "Easy" },
    { q: "What is the difference between correlation and causation? Give an example.", topic: "Statistics", difficulty: "Easy" },
    { q: "How would you visualize the distribution of a skewed dataset effectively?", topic: "Visualization", difficulty: "Medium" },
    { q: "What is p-value? How do you interpret it and what are its limitations?", topic: "Statistics", difficulty: "Hard" },
  ],
  android: [
    { q: "Explain the Android Activity lifecycle with all callbacks and their use cases.", topic: "Lifecycle", difficulty: "Medium" },
    { q: "What is Jetpack Compose? How does it differ from the traditional View system?", topic: "Jetpack Compose", difficulty: "Medium" },
    { q: "Explain Room database and how you would implement a DAO with LiveData.", topic: "Room DB", difficulty: "Hard" },
    { q: "How do coroutines work in Kotlin? What is the difference between launch and async?", topic: "Kotlin", difficulty: "Hard" },
    { q: "What is the MVVM pattern in Android? How do ViewModel and LiveData fit in?", topic: "Lifecycle", difficulty: "Medium" },
    { q: "How would you consume a REST API in Android using Retrofit?", topic: "APIs", difficulty: "Medium" },
    { q: "Explain the difference between Serializable and Parcelable in Android.", topic: "Kotlin", difficulty: "Easy" },
  ],
  system: [
    { q: "How would you design a URL shortening service like bit.ly? Cover all major components.", topic: "Scalability", difficulty: "Hard" },
    { q: "Explain CAP theorem. Can you have all three: Consistency, Availability, Partition tolerance?", topic: "CAP Theorem", difficulty: "Hard" },
    { q: "What is load balancing? Compare round-robin, least connections, and IP hash strategies.", topic: "Load Balancing", difficulty: "Medium" },
    { q: "How would you design a notification system that handles millions of users?", topic: "Scalability", difficulty: "Hard" },
    { q: "What is the difference between horizontal and vertical scaling?", topic: "Scalability", difficulty: "Easy" },
    { q: "Explain microservices vs monolithic architecture. What are the trade-offs?", topic: "Microservices", difficulty: "Medium" },
    { q: "How would you implement a distributed cache? Discuss consistency strategies.", topic: "Caching", difficulty: "Hard" },
  ],
};

function analyzeAnswer(answer, question) {
  const words = answer.trim().split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const sentences = answer.split(/[.!?]+/).filter(s => s.trim().length > 2);
  const avgSentenceLen = sentences.length > 0 ? wordCount / sentences.length : 0;
  const techTerms = ["algorithm","complexity","implementation","architecture","pattern","framework","function","method","class","object","component","database","query","index","cache","api","server","client","async","callback","promise","hook","state","render","deploy","scale","optimize","debug","test","interface","inheritance","polymorphism","abstraction","encapsulation","recursion","iteration","loop","array","tree","graph","hash","sort","search","binary","linear","stack","queue","pointer","memory","thread","process","network","protocol","request","response","model","layer","node","edge","weight","gradient","loss","epoch","batch","feature","label","train","validation"];
  const lowerAnswer = answer.toLowerCase();
  const techTermCount = techTerms.filter(t => lowerAnswer.includes(t)).length;
  const exampleKeywords = ["example","for instance","such as","e.g.","consider","imagine","suppose","like when","in practice"];
  const hasExamples = exampleKeywords.some(k => lowerAnswer.includes(k));
  const structureWords = ["first","second","third","finally","however","therefore","because","since","also","additionally","moreover","furthermore","in contrast","on the other hand","to summarize"];
  const structureCount = structureWords.filter(w => lowerAnswer.includes(w)).length;
  const fillerWords = ["um","uh","you know","basically","literally","kind of","sort of"];
  const fillerCount = fillerWords.filter(w => lowerAnswer.includes(w)).length;

  let confidence = 50;
  if (wordCount > 80) confidence += 20; else if (wordCount > 40) confidence += 10; else if (wordCount < 15) confidence -= 20;
  if (structureCount >= 2) confidence += 15;
  if (fillerCount > 2) confidence -= 15;
  if (hasExamples) confidence += 10;
  confidence = Math.max(10, Math.min(95, confidence));

  let clarity = 50;
  if (avgSentenceLen >= 8 && avgSentenceLen <= 20) clarity += 20; else if (avgSentenceLen > 30) clarity -= 15;
  if (structureCount >= 3) clarity += 15;
  if (wordCount > 20) clarity += 10;
  clarity = Math.max(10, Math.min(95, clarity));

  let depth = 40;
  depth += Math.min(30, techTermCount * 4);
  if (hasExamples) depth += 15;
  if (wordCount > 60) depth += 10;
  depth = Math.max(10, Math.min(95, depth));

  let relevance = 60;
  const qWords = question.toLowerCase().split(/\s+/);
  const overlap = qWords.filter(w => w.length > 4 && lowerAnswer.includes(w)).length;
  relevance += Math.min(25, overlap * 5);
  if (wordCount < 10) relevance -= 20;
  relevance = Math.max(10, Math.min(95, relevance));

  let completeness = 50;
  if (wordCount > 100) completeness += 25; else if (wordCount > 50) completeness += 15; else if (wordCount < 20) completeness -= 20;
  if (hasExamples) completeness += 10;
  completeness = Math.max(10, Math.min(95, completeness));

  const overall = Math.round((confidence + clarity + depth + relevance + completeness) / 5);
  const feedback = [];
  if (wordCount < 20) feedback.push({ type: "weak", text: "Answer too short — expand with more details." });
  if (!hasExamples) feedback.push({ type: "tip", text: "Add real-world examples to strengthen your answer." });
  if (techTermCount < 2) feedback.push({ type: "weak", text: "Use more domain-specific technical terms." });
  if (structureCount < 1) feedback.push({ type: "tip", text: "Use structured words like First, Additionally for clarity." });
  if (wordCount > 40 && hasExamples && techTermCount >= 3) feedback.push({ type: "strong", text: "Great technical depth with practical examples!" });
  if (confidence > 75) feedback.push({ type: "strong", text: "Strong confident delivery!" });
  return { confidence, clarity, depth, relevance, completeness, overall, wordCount, hasExamples, techTermCount, feedback };
}

function hexToRgb(hex) {
  return `${parseInt(hex.slice(1,3),16)},${parseInt(hex.slice(3,5),16)},${parseInt(hex.slice(5,7),16)}`;
}

const ScoreRing = ({ score, label, color, size = 80 }) => {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, minWidth:size }}>
      <div style={{ position:"relative", width:size, height:size }}>
        <svg width={size} height={size} style={{ transform:"rotate(-90deg)", position:"absolute", top:0, left:0 }}>
          <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={8} />
          <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={8}
            strokeDasharray={`${dash} ${circumference - dash}`} strokeLinecap="round"
            style={{ transition:"stroke-dasharray 1s ease" }} />
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontSize:size > 70 ? 15 : 12, fontWeight:800, color, fontFamily:"monospace" }}>{score}%</span>
        </div>
      </div>
      <span style={{ fontSize:10, color:"rgba(255,255,255,0.45)", textTransform:"uppercase", letterSpacing:1, textAlign:"center" }}>{label}</span>
    </div>
  );
};

export default function App() {
  const [stage, setStage] = useState("select");
  const [selectedField, setSelectedField] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(120);
  const [timerActive, setTimerActive] = useState(false);
  const [analysisResults, setAnalysisResults] = useState([]);
  const [hoveredField, setHoveredField] = useState(null);
  const [loadingReview, setLoadingReview] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const timerRef = useRef(null);

  const isMobile = windowWidth < 600;
  const isTablet = windowWidth < 900;

  useEffect(() => {
    setTimeout(() => setAnimateIn(true), 100);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      handleNext();
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timeLeft]);

  const startInterview = (field) => {
    setSelectedField(field);
    const bank = QUESTION_BANK[field.id];
    const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, 5);
    setQuestions(shuffled);
    setCurrentQ(0);
    setAnswers({});
    setCurrentAnswer("");
    setTimeLeft(120);
    setTimerActive(true);
    setStage("interview");
  };

  const goBack = () => {
    clearInterval(timerRef.current);
    setTimerActive(false);
    setStage("select");
    setSelectedField(null);
    setAnswers({});
    setCurrentAnswer("");
    setCurrentQ(0);
  };

  const handleNext = () => {
    clearInterval(timerRef.current);
    const newAnswers = { ...answers, [currentQ]: currentAnswer };
    setAnswers(newAnswers);
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setCurrentAnswer("");
      setTimeLeft(120);
      setTimerActive(true);
    } else {
      setTimerActive(false);
      setLoadingReview(true);
      setTimeout(() => {
        const results = questions.map((q, i) => ({
          question: q,
          answer: newAnswers[i] || "",
          analysis: analyzeAnswer(newAnswers[i] || "", q.q),
        }));
        setAnalysisResults(results);
        setLoadingReview(false);
        setStage("review");
      }, 1800);
    }
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const getWeakTopics = () => {
    const topicScores = {};
    analysisResults.forEach(r => {
      const t = r.question.topic;
      if (!topicScores[t]) topicScores[t] = [];
      topicScores[t].push(r.analysis.overall);
    });
    return Object.entries(topicScores)
      .map(([topic, scores]) => ({ topic, avg: Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) }))
      .sort((a,b) => a.avg - b.avg);
  };
  const getOverallScore = () => !analysisResults.length ? 0 : Math.round(analysisResults.reduce((s,r) => s+r.analysis.overall, 0)/analysisResults.length);
  const getAvgMetric = (metric) => !analysisResults.length ? 0 : Math.round(analysisResults.reduce((s,r) => s+r.analysis[metric], 0)/analysisResults.length);
  const getBadge = (score) => {
    if (score >= 80) return { label: "Interview Ready 🚀", color: "#10B981" };
    if (score >= 65) return { label: "Almost There 💪", color: "#F59E0B" };
    if (score >= 50) return { label: "Needs Practice 📚", color: "#F97316" };
    return { label: "Keep Grinding 🔥", color: "#EF4444" };
  };

  const pad = isMobile ? "20px 14px" : "28px 24px";

  return (
    <div style={{ minHeight:"100vh", background:"#080B14", fontFamily:"'DM Sans',system-ui,sans-serif", color:"#E8ECF4", overflowX:"hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap" rel="stylesheet" />
      <style>{`
        *{box-sizing:border-box}body{margin:0}
        textarea{outline:none}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        .fc:hover{transform:translateY(-3px)!important;transition:all 0.2s!important}
        .btnP:hover{opacity:0.85;transform:scale(1.02)}
        .btnS:hover{background:rgba(255,255,255,0.09)!important}
        .backBtn:hover{background:rgba(255,255,255,0.09)!important;border-color:rgba(255,255,255,0.2)!important}
      `}</style>

      <div style={{ position:"fixed", inset:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(0,212,255,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.022) 1px,transparent 1px)", backgroundSize:"48px 48px" }} />

      <div style={{ position:"relative", zIndex:1, maxWidth:960, margin:"0 auto", padding: isMobile ? "20px 14px 40px" : "36px 24px 60px" }}>

        {/* ── BACK BUTTON BAR ── */}
        {stage !== "select" && (
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24, animation:"fadeUp 0.35s ease" }}>
            <button onClick={goBack} className="backBtn"
              style={{ display:"flex", alignItems:"center", gap:7, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"8px 16px", color:"#E8ECF4", fontSize:13, fontWeight:700, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit" }}>
              ← Back
            </button>
            {selectedField && (
              <span style={{ fontSize:13, color:"rgba(255,255,255,0.35)" }}>
                <span style={{ color:selectedField.color }}>{selectedField.icon} {selectedField.label}</span>
                {stage === "interview" && ` · Q${currentQ+1}/${questions.length}`}
              </span>
            )}
          </div>
        )}

        {/* ── PAGE HEADER ── */}
        <div style={{ textAlign:"center", marginBottom: isMobile ? 28 : 44, opacity:animateIn?1:0, transform:animateIn?"translateY(0)":"translateY(18px)", transition:"all 0.75s cubic-bezier(0.16,1,0.3,1)" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(0,212,255,0.08)", border:"1px solid rgba(0,212,255,0.18)", borderRadius:20, padding:"5px 14px", fontSize:10, color:"#00D4FF", letterSpacing:2.5, textTransform:"uppercase", marginBottom:14 }}>
            🤖 AI Interview Analyzer
          </div>
          <h1 style={{ fontSize: isMobile ? 24 : isTablet ? 36 : 46, fontWeight:900, lineHeight:1.1, background:"linear-gradient(135deg,#E8ECF4 0%,#00D4FF 55%,#A855F7 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", margin:"0 0 10px" }}>
            {stage === "select" ? "Choose Your Domain" : stage === "interview" ? "Mock Interview" : "Your Report Card"}
          </h1>
          <p style={{ fontSize: isMobile ? 13 : 15, color:"rgba(232,236,244,0.42)", maxWidth:440, margin:"0 auto", lineHeight:1.65 }}>
            {stage === "select" ? "Pick a field, answer 5 AI questions, get a detailed readiness report." :
             stage === "interview" ? "Answer honestly — more detail = better score." :
             "Complete performance breakdown with personalised tips."}
          </p>
        </div>

        {/* ══ FIELD SELECTION ══ */}
        {stage === "select" && (
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr 1fr" : isTablet ? "repeat(3,1fr)" : "repeat(4,1fr)", gap: isMobile ? 10 : 14 }}>
            {FIELDS.map((field, i) => (
              <div key={field.id} className="fc"
                style={{ background: hoveredField===field.id ? `linear-gradient(135deg,rgba(${hexToRgb(field.color)},0.14),rgba(${hexToRgb(field.color)},0.04))` : "rgba(255,255,255,0.03)", border:`1px solid ${hoveredField===field.id ? field.color : "rgba(255,255,255,0.06)"}`, borderRadius:14, padding: isMobile ? "16px 12px" : "20px 16px", cursor:"pointer", transition:"border-color 0.25s, background 0.25s, box-shadow 0.25s", boxShadow: hoveredField===field.id ? `0 14px 28px rgba(${hexToRgb(field.color)},0.12)` : "none", opacity:animateIn?1:0, animation:`fadeUp 0.45s ease ${i*0.05}s both` }}
                onMouseEnter={() => setHoveredField(field.id)}
                onMouseLeave={() => setHoveredField(null)}
                onClick={() => startInterview(field)}>
                <div style={{ fontSize: isMobile ? 24 : 28, marginBottom:9 }}>{field.icon}</div>
                <div style={{ fontSize: isMobile ? 12 : 13, fontWeight:700, marginBottom:8, color:"#E8ECF4", lineHeight:1.3 }}>{field.label}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginBottom:10 }}>
                  {field.topics.slice(0,3).map(t => (
                    <span key={t} style={{ fontSize:9, padding:"2px 6px", borderRadius:5, background:`rgba(${hexToRgb(field.color)},0.12)`, color:field.color }}>{t}</span>
                  ))}
                </div>
                <div style={{ fontSize:12, color:field.color, fontWeight:700 }}>Start →</div>
              </div>
            ))}
          </div>
        )}

        {/* ══ INTERVIEW ══ */}
        {stage === "interview" && questions.length > 0 && !loadingReview && (
          <div style={{ maxWidth:700, margin:"0 auto", animation:"fadeUp 0.4s ease" }}>
            <div style={{ display:"flex", gap:6, marginBottom:22 }}>
              {questions.map((_, i) => (
                <div key={i} style={{ flex:1, height:4, borderRadius:2, background: i <= currentQ ? selectedField.color : "rgba(255,255,255,0.08)", opacity: i < currentQ ? 0.45 : 1, transition:"all 0.3s" }} />
              ))}
            </div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18, flexWrap:"wrap", gap:8 }}>
              <span style={{ fontSize:11, padding:"4px 11px", borderRadius:20, background: questions[currentQ].difficulty==="Hard"?"rgba(239,68,68,0.12)":questions[currentQ].difficulty==="Medium"?"rgba(245,158,11,0.12)":"rgba(16,185,129,0.12)", color: questions[currentQ].difficulty==="Hard"?"#EF4444":questions[currentQ].difficulty==="Medium"?"#F59E0B":"#10B981", fontWeight:700 }}>
                {questions[currentQ].difficulty} · {questions[currentQ].topic}
              </span>
              <div style={{ fontFamily:"monospace", fontSize: isMobile ? 17 : 20, fontWeight:700, color: timeLeft<=20?"#EF4444":timeLeft<=40?"#F59E0B":"#10B981", background:`rgba(${timeLeft<=20?"239,68,68":timeLeft<=40?"245,158,11":"16,185,129"},0.1)`, padding:"5px 13px", borderRadius:9, animation: timeLeft<=10 ? "pulse 0.7s ease infinite" : "none" }}>
                ⏱ {formatTime(timeLeft)}
              </div>
            </div>

            <div style={{ background:`rgba(${hexToRgb(selectedField.color)},0.05)`, border:`1px solid rgba(${hexToRgb(selectedField.color)},0.14)`, borderRadius:14, padding: isMobile ? "18px 14px" : "24px 22px", marginBottom:18 }}>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.28)", textTransform:"uppercase", letterSpacing:2, marginBottom:10 }}>Q{currentQ+1} of {questions.length}</div>
              <p style={{ fontSize: isMobile ? 14 : 17, lineHeight:1.65, fontWeight:500, color:"#E8ECF4", margin:0 }}>{questions[currentQ].q}</p>
            </div>

            <textarea value={currentAnswer} onChange={e => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here... Be detailed! Use examples, explain concepts clearly, mention technical terms."
              style={{ width:"100%", minHeight: isMobile ? 130 : 170, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:12, padding: isMobile ? "13px" : "16px", color:"#E8ECF4", fontSize: isMobile ? 13 : 14, lineHeight:1.7, resize:"vertical", fontFamily:"inherit", transition:"border-color 0.2s" }}
              onFocus={e => e.target.style.borderColor = selectedField.color}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.09)"} />

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:12, flexWrap:"wrap", gap:8 }}>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.22)" }}>{currentAnswer.split(/\s+/).filter(w=>w).length} words</span>
              <button onClick={handleNext} className="btnP"
                style={{ background:`linear-gradient(135deg,${selectedField.color},${selectedField.color}88)`, border:"none", borderRadius:11, padding: isMobile ? "11px 22px" : "12px 28px", color:"#080B14", fontWeight:800, fontSize: isMobile ? 13 : 14, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit" }}>
                {currentQ < questions.length - 1 ? "Next →" : "Finish & Analyze ⚡"}
              </button>
            </div>
          </div>
        )}

        {/* ══ LOADING ══ */}
        {loadingReview && (
          <div style={{ textAlign:"center", padding:"60px 0", animation:"fadeUp 0.4s ease" }}>
            <div style={{ fontSize:44, marginBottom:14, display:"inline-block", animation:"spin 1s linear infinite" }}>🧠</div>
            <p style={{ color:"#00D4FF", fontSize:17, fontWeight:700, margin:"0 0 6px" }}>Analyzing your responses...</p>
            <p style={{ color:"rgba(255,255,255,0.32)", fontSize:13, margin:0 }}>Evaluating confidence, clarity, depth and relevance</p>
          </div>
        )}

        {/* ══ REVIEW ══ */}
        {stage === "review" && analysisResults.length > 0 && (() => {
          const overall = getOverallScore();
          const badge = getBadge(overall);
          const weakTopics = getWeakTopics();
          const ringSize = isMobile ? 64 : 78;
          return (
            <div style={{ maxWidth:740, margin:"0 auto", animation:"fadeUp 0.4s ease" }}>

              <div style={{ background:`linear-gradient(135deg,rgba(${hexToRgb(selectedField.color)},0.11),rgba(168,85,247,0.07))`, border:`1px solid rgba(${hexToRgb(selectedField.color)},0.18)`, borderRadius:18, padding: isMobile ? "24px 16px" : "36px 30px", marginBottom:16, textAlign:"center" }}>
                <div style={{ fontSize: isMobile ? 50 : 64, fontFamily:"monospace", fontWeight:900, color:selectedField.color, lineHeight:1 }}>{overall}%</div>
                <div style={{ display:"inline-block", background:badge.color, borderRadius:20, padding:"5px 16px", fontSize:13, fontWeight:800, color:"#080B14", margin:"10px 0 8px" }}>{badge.label}</div>
                <p style={{ color:"rgba(255,255,255,0.38)", fontSize:13, margin:0 }}>{selectedField.icon} {selectedField.label} · {analysisResults.length} Questions</p>
              </div>

              <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:pad, marginBottom:14 }}>
                <h3 style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2.5, color:"rgba(255,255,255,0.3)", margin:"0 0 22px" }}>Performance Parameters</h3>
                <div style={{ display:"flex", justifyContent:"space-around", flexWrap:"wrap", gap: isMobile ? 14 : 20 }}>
                  <ScoreRing score={getAvgMetric("confidence")} label="Confidence" color="#00D4FF" size={ringSize} />
                  <ScoreRing score={getAvgMetric("clarity")} label="Clarity" color="#A855F7" size={ringSize} />
                  <ScoreRing score={getAvgMetric("depth")} label="Depth" color="#F59E0B" size={ringSize} />
                  <ScoreRing score={getAvgMetric("relevance")} label="Relevance" color="#10B981" size={ringSize} />
                  <ScoreRing score={getAvgMetric("completeness")} label="Completeness" color="#EC4899" size={ringSize} />
                </div>
              </div>

              <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:pad, marginBottom:14 }}>
                <h3 style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2.5, color:"rgba(255,255,255,0.3)", margin:"0 0 18px" }}>Topic Breakdown</h3>
                {weakTopics.map(({ topic, avg }) => (
                  <div key={topic} style={{ marginBottom:13 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                      <span style={{ fontSize:13, fontWeight:600 }}>{topic}</span>
                      <span style={{ fontSize:12, fontFamily:"monospace", fontWeight:700, color: avg>=70?"#10B981":avg>=50?"#F59E0B":"#EF4444" }}>{avg}%</span>
                    </div>
                    <div style={{ height:5, background:"rgba(255,255,255,0.06)", borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${avg}%`, borderRadius:3, background: avg>=70?"#10B981":avg>=50?"#F59E0B":"#EF4444", transition:"width 1.1s ease" }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:pad, marginBottom:14 }}>
                <h3 style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2.5, color:"rgba(255,255,255,0.3)", margin:"0 0 18px" }}>Question-by-Question</h3>
                {analysisResults.map((r, i) => (
                  <div key={i} style={{ marginBottom:16, paddingBottom:16, borderBottom: i<analysisResults.length-1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10, marginBottom:7 }}>
                      <p style={{ fontSize:13, color:"rgba(255,255,255,0.62)", flex:1, lineHeight:1.5, margin:0 }}>Q{i+1}: {r.question.q.slice(0,85)}...</p>
                      <span style={{ fontFamily:"monospace", fontWeight:800, fontSize: isMobile?15:17, color: r.analysis.overall>=70?"#10B981":r.analysis.overall>=50?"#F59E0B":"#EF4444", whiteSpace:"nowrap" }}>{r.analysis.overall}%</span>
                    </div>
                    {r.answer ? (
                      <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                        {r.analysis.feedback.map((f,j) => (
                          <span key={j} style={{ fontSize:10, padding:"2px 8px", borderRadius:5, background: f.type==="strong"?"rgba(16,185,129,0.1)":f.type==="weak"?"rgba(239,68,68,0.1)":"rgba(245,158,11,0.1)", color: f.type==="strong"?"#10B981":f.type==="weak"?"#EF4444":"#F59E0B" }}>{f.text}</span>
                        ))}
                        <span style={{ fontSize:10, color:"rgba(255,255,255,0.22)" }}>{r.analysis.wordCount}w · {r.analysis.hasExamples?"✓ Ex":"✗ Ex"}</span>
                      </div>
                    ) : <span style={{ fontSize:11, color:"rgba(239,68,68,0.55)" }}>⚠ Not answered</span>}
                  </div>
                ))}
              </div>

              <div style={{ background:"linear-gradient(135deg,rgba(168,85,247,0.08),rgba(0,212,255,0.04))", border:"1px solid rgba(168,85,247,0.16)", borderRadius:16, padding:pad, marginBottom:24 }}>
                <h3 style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2.5, color:"rgba(255,255,255,0.3)", margin:"0 0 18px" }}>🗺 Personalized Prep Roadmap</h3>
                {weakTopics.slice(0,3).map(({ topic, avg }, i) => (
                  <div key={topic} style={{ display:"flex", gap:12, marginBottom:14, alignItems:"flex-start" }}>
                    <div style={{ width:26, height:26, borderRadius:7, background: avg<50?"rgba(239,68,68,0.16)":"rgba(245,158,11,0.16)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color: avg<50?"#EF4444":"#F59E0B", flexShrink:0 }}>{i+1}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:13, marginBottom:3 }}>{avg<50?"🔴":"🟡"} Focus: {topic}</div>
                      <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", lineHeight:1.55 }}>
                        {avg<40 ? `Score very low (${avg}%). Start from basics, practice daily for 1–2 weeks.` : `Score ${avg}%. Revise concepts, do mock problems, explain out loud.`}
                      </div>
                    </div>
                  </div>
                ))}
                {overall >= 75 && <div style={{ marginTop:12, padding:"9px 13px", background:"rgba(16,185,129,0.09)", borderRadius:9, color:"#10B981", fontSize:13 }}>✅ Performing well! Keep practicing weak spots and do timed interviews.</div>}
              </div>

              <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
                <button onClick={goBack} className="btnS"
                  style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:11, padding:"11px 24px", color:"#E8ECF4", fontWeight:700, fontSize:13, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit" }}>
                  ↩ Change Field
                </button>
                <button onClick={() => startInterview(selectedField)} className="btnP"
                  style={{ background:`linear-gradient(135deg,${selectedField.color},${selectedField.color}88)`, border:"none", borderRadius:11, padding:"11px 24px", color:"#080B14", fontWeight:800, fontSize:13, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit" }}>
                  🔄 Retry {selectedField.label}
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}