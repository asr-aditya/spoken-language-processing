import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "slp-roadmap-progress";
const BASE = "https://learnius.com/slp";

const COURSE_DATA = [
    {
        id: "phase1",
        phase: 1,
        title: "Orientation",
        timeEstimate: "Day 1",
        priority: "skim",
        module: "Course Logistics",
        moduleUrl: `${BASE}/1+Course+Logistics/SLP+Course+Logistics`,
        description: "Get oriented with the course structure, calendar, and grading.",
        connectionToWork: "Understand the lab assignments — they may give you hands-on practice relevant to your accent conversion pipeline.",
        items: [
            { id: "p1_1", text: "Read the SLP Course Logistics overview", url: `${BASE}/1+Course+Logistics/SLP+Course+Logistics` },
            { id: "p1_2", text: "Check the lectures calendar & lab calendar", url: `${BASE}/1+Course+Logistics/2+Lectures` },
            { id: "p1_3", text: "Note the grading structure and assignments", url: `${BASE}/1+Course+Logistics/4+Grading` },
            { id: "p1_4", text: "Skim the recommended books (Jurafsky 2022)", url: `${BASE}/1+Course+Logistics/2+Lectures/SLP+Books/Jurafsky+2022` },
        ],
    },
    {
        id: "phase2",
        phase: 2,
        title: "Big Picture",
        timeEstimate: "Days 2–4",
        priority: "medium",
        module: "Introduction to the SLP Course",
      moduleUrl: `${BASE}/2+Introduction/Introduction+to+the+SLP+Course`,
      description: "Understand the landscape of spoken language processing systems.",
      connectionToWork: "The traditional vs. E2E debate maps directly onto your HuBERT + NSF-HiFiGAN hybrid approach vs. fully end-to-end conversion.",
      items: [
            { id: "p2_1", text: "Virtual Assistants — overview of spoken dialogue systems", url: `${BASE}/2+Introduction/1+Virtual+Assistants` },
            { id: "p2_2", text: "Traditional vs. End-to-End Models — architectural tradeoffs", url: `${BASE}/2+Introduction/2+Traditional+Vs.+End-to-End+Models` },
            { id: "p2_3", text: "Ethical Challenges — bias in speech systems, accent discrimination", url: `${BASE}/2+Introduction/3+Ethical+Challenges` },
        ],
    },
    {
        id: "phase3",
        phase: 3,
        title: "Speech Science Foundations",
        timeEstimate: "Week 1–2",
        priority: "critical",
        module: "Speech Production, Perception & Phonetics",
      moduleUrl: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/Speech+Production,+Perception+and+Phonetics`,
      description: "Foundational material explaining why your accent conversion system produces certain artifacts.",
      connectionToWork: "Understanding formant patterns for Indian vs. American English vowel spaces will help diagnose your vowel drift problem.",
      items: [
            { id: "p3_1", text: "Spoken Language Communication — the speech chain", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/1+Spoken+Language+Communication` },
            { id: "p3_2", text: "Speech Production — articulatory phonetics, vocal tract modeling", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/2+Speech+Production`, hint: "Key: formant patterns for Indian vs American English vowels → vowel drift diagnosis" },
            { id: "p3_3", text: "Speech Perception — categorical perception, accent evaluation", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/3+Speech+Perception`, hint: "Key: perceptual evaluation criteria for your system" },
            { id: "p3_4", text: "Phonetics — IPA, phoneme inventories, coarticulation", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/4+Phonetics`, hint: "Key: retroflex consonants, vowel quality differences between accents" },
            { id: "p3_5", text: "Prosody — stress, rhythm, intonation patterns", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/5+Prosody`, hint: "Key: Indian English = syllable-timed, American = stress-timed → F0/RMVPE implications" },
            { id: "p3_6", text: "Work through the Problems set", url: `${BASE}/3+Speech+Production,+Perception+and+Phonetics/6+Problems` },
        ],
    },
    {
        id: "phase4",
        phase: 4,
        title: "Signal Processing Core",
        timeEstimate: "Week 2–3",
        priority: "critical",
        module: "Speech Signal Representations",
      moduleUrl: `${BASE}/4+Speech+Signal+Representations/4.+Speech+Signal+Representations`,
      description: "Formalize the signal processing theory you use daily to debug issues at the signal level.",
      connectionToWork: "The STFT window at chunk boundaries is the root cause of your end-of-word hallucination in streaming mode.",
      items: [
            { id: "p4_1", text: "Time-Domain — waveform analysis, windowing, energy, ZCR", url: `${BASE}/4+Speech+Signal+Representations/1+Time-Domain` },
            { id: "p4_2", text: "Frequency-Domain — DFT/FFT, spectral analysis, harmonics", url: `${BASE}/4+Speech+Signal+Representations/2+Frequency-Domain`, hint: "Relates to: how your HuBERT encoder processes spectral features" },
            { id: "p4_3", text: "Spectrogram — STFT, time-frequency tradeoffs", url: `${BASE}/4+Speech+Signal+Representations/3+Spectrogram`, hint: "Relates to: chunk boundary artifacts in your streaming system" },
            { id: "p4_4", text: "Mel-Frequency Cepstrum — mel filterbanks, MFCCs, deltas", url: `${BASE}/4+Speech+Signal+Representations/4+Mel-Frequency+Cepstrum`, hint: "Relates to: why mel-scale is perceptually motivated for your features" },
            { id: "p4_5", text: "Work through the Problems set", url: `${BASE}/4+Speech+Signal+Representations/5+Problems` },
        ],
    },
    {
        id: "phase5",
        phase: 5,
        title: "Source-Filter Theory",
        timeEstimate: "Week 3–5",
        priority: "critical",
        module: "Model of Speech Production",
      moduleUrl: `${BASE}/5+Model+of+Speech+Production/Model+of+Speech+Production`,
      description: "The theoretical backbone for understanding voice conversion at a deeper level.",
      connectionToWork: "The source-filter decomposition is exactly what your system does — F0 as source (RMVPE), spectral envelope as filter (HuBERT).",
      items: [
            { id: "p5_1", text: "System Modelling — speech as a system, source-filter model", url: `${BASE}/5+Model+of+Speech+Production/1+System+Modelling`, hint: "Critical: maps to your F0 extraction + spectral encoder architecture" },
            { id: "p5_2", text: "LTI Systems — impulse response, convolution, linearity", url: `${BASE}/5+Model+of+Speech+Production/2+LTI+Systems` },
            { id: "p5_3", text: "Transfer Function — z-transform, poles and zeros", url: `${BASE}/5+Model+of+Speech+Production/3+Transfer+Function`, hint: "Relates to: vocal tract resonances (formants) as poles" },
            { id: "p5_4", text: "Filtering — digital filter design, FIR/IIR", url: `${BASE}/5+Model+of+Speech+Production/4+Filtering` },
            { id: "p5_5", text: "Acoustical Model — tube model, formant frequencies", url: `${BASE}/5+Model+of+Speech+Production/5+Acoustical+Model`, hint: "Critical: accent conversion = shifting formant frequencies & trajectories" },
            { id: "p5_6", text: "Linear Prediction — LPC analysis, vocal tract model", url: `${BASE}/5+Model+of+Speech+Production/6+Linear+Prediction`, hint: "Relates to: LP residual as alternative source signal for VC" },
            { id: "p5_7", text: "Work through the Problems set", url: `${BASE}/5+Model+of+Speech+Production/7+Problems` },
        ],
    },
    {
        id: "phase6a",
        phase: "6A",
        title: "Synthesis — Fundamentals",
        timeEstimate: "Week 5–6",
        priority: "critical",
      module: "Speech Synthesis — Part A: Fundamental Concepts",
      moduleUrl: `${BASE}/9+Speech+Synthesis/Speech+Synthesis`,
      description: "Core TTS concepts, evaluation methods, and probabilistic formulations.",
      connectionToWork: "Evaluate whether your current metrics (phoneme error rate) are sufficient or if you need perceptual MOS evaluation.",
      items: [
            { id: "p6a_1", text: "Introduction — history and overview of TTS", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/1+Introduction+do+Speech+Synthesis` },
            { id: "p6a_2", text: "Technologies — concatenative, parametric, neural approaches", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/2+Technologies` },
            { id: "p6a_3", text: "Evaluation — MOS, PESQ, subjective vs. objective metrics", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/3+Evaluation`, hint: "Action: assess if phoneme error rate alone is sufficient for your system" },
            { id: "p6a_4", text: "Probabilistic Formulation — generative models for speech", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/4+Probabilistic+Formulation` },
        ],
    },
    {
        id: "phase6b",
        phase: "6B",
        title: "Synthesis — Core Pipeline",
        timeEstimate: "Week 6–7",
        priority: "critical",
      module: "Speech Synthesis — Part B: Pipeline Components",
      moduleUrl: `${BASE}/9+Speech+Synthesis/Speech+Synthesis`,
      description: "The TTS pipeline components that directly parallel your accent conversion architecture.",
      connectionToWork: "Your NSF-HiFiGAN vocoder and HuBERT encoder map directly to the acoustic model → vocoder pipeline covered here.",
      items: [
            { id: "p6b_1", text: "TTS Front End — text normalization, G2P, prosody prediction", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/5+TTS+Front+End`, hint: "Relates to: CTC loss for phoneme alignment = content preservation" },
            { id: "p6b_2", text: "Acoustic Model — spectral prediction, duration modelling", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/6+Acoustic+Model`, hint: "Critical: direct parallel to your HuBERT encoder's role" },
            { id: "p6b_3", text: "Waveform Generation — WaveNet, WaveRNN, HiFi-GAN vocoders", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/7+Waveform+Generation`, hint: "Critical: deep-dive into your NSF-HiFiGAN architecture" },
            { id: "p6b_4", text: "Speaker and Style Embeddings — identity control", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/8+Speaker+and+Style+Embeddings`, hint: "Relates to: disentangling speaker identity from accent features" },
        ],
    },
    {
        id: "phase6c",
        phase: "6C",
        title: "Synthesis — Modern & Advanced",
        timeEstimate: "Week 7–8",
        priority: "critical",
      module: "Speech Synthesis — Part C: Advanced Topics",
      moduleUrl: `${BASE}/9+Speech+Synthesis/Speech+Synthesis`,
      description: "End-to-end models and cutting-edge approaches that could reshape your system architecture.",
      connectionToWork: "Codec-based approaches (EnCodec, VALL-E style) could be a next-gen architecture for accent conversion with better streaming properties.",
      items: [
            { id: "p6c_1", text: "End-to-End Models — VITS, single-stage synthesis", url: `${BASE}/9+Speech+Synthesis/1+Fundamental+Concepts/9+End-to-End+Models`, hint: "Consider: could E2E simplify your streaming architecture?" },
            { id: "p6c_2", text: "Advanced: Acoustic Model — advanced acoustic modelling", url: `${BASE}/9+Speech+Synthesis/2+Advanced+Topics/1+Acoustic+Model` },
            { id: "p6c_3", text: "Advanced: Waveform Generation — cutting-edge vocoders", url: `${BASE}/9+Speech+Synthesis/2+Advanced+Topics/2+Waveform+Generation` },
            { id: "p6c_4", text: "Advanced: End-to-End Models — latest E2E architectures", url: `${BASE}/9+Speech+Synthesis/2+Advanced+Topics/3+End-to-End+Models` },
            { id: "p6c_5", text: "Advanced: Neural Codec Language Modeling — EnCodec, VALL-E", url: `${BASE}/9+Speech+Synthesis/2+Advanced+Topics/4+Neural+Codec+Language+Modeling`, hint: "Future direction: codec-based VC with potentially better streaming" },
        ],
    },
];

const PRIORITY_CONFIG = {
    skim: { label: "Skim", color: "#64748b", bg: "#f1f5f9", icon: "◇" },
    medium: { label: "Medium", color: "#d97706", bg: "#fffbeb", icon: "◆" },
    critical: { label: "Critical", color: "#dc2626", bg: "#fef2f2", icon: "●" },
};

function useStorage() {
    const [progress, setProgress] = useState({});
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setProgress(JSON.parse(saved));
      } catch { }
      setLoaded(true);
  }, []);

    const save = useCallback((newProgress) => {
        setProgress(newProgress);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
        } catch (e) {
            console.error("Storage error:", e);
        }
    }, []);

    return { progress, save, loaded };
}

function ProgressRing({ percent, size = 44, stroke = 4 }) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percent / 100) * circ;
    const color = percent === 100 ? "#16a34a" : percent > 0 ? "#f59e0b" : "#e2e8f0";
    return (
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
            <circle
                cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color}
                strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 0.5s ease, stroke 0.3s ease" }}
            />
            <text
                x={size / 2} y={size / 2}
                textAnchor="middle" dominantBaseline="central"
                style={{ transform: "rotate(90deg)", transformOrigin: "center", fontSize: 11, fontWeight: 600, fill: "#475569", fontFamily: "inherit" }}
            >
                {Math.round(percent)}%
            </text>
        </svg>
    );
}

function LinkIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
    );
}

function CheckItem({ item, checked, onToggle }) {
    return (
      <div
          style={{
              display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0",
              borderBottom: "1px solid #f8fafc",
              transition: "opacity 0.2s",
              opacity: checked ? 0.55 : 1,
          }}
      >
          <span
              onClick={onToggle}
              style={{
                  width: 22, height: 22, minWidth: 22, borderRadius: 6, marginTop: 1,
                  border: checked ? "2px solid #16a34a" : "2px solid #cbd5e1",
                  background: checked ? "#16a34a" : "white",
                  display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.2s ease", cursor: "pointer",
        }}
          >
              {checked && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                  </svg>
              )}
          </span>
          <span style={{ flex: 1 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <span
                      onClick={onToggle}
                      style={{ fontSize: 14, lineHeight: 1.5, color: "#1e293b", cursor: "pointer", textDecoration: checked ? "line-through" : "none", textDecorationColor: "#94a3b8" }}
                  >
                      {item.text}
                  </span>
                  {item.url && (
                      <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open in Learnius"
                          style={{
                              display: "inline-flex", alignItems: "center", gap: 3,
                              fontSize: 11, color: "#6366f1", textDecoration: "none",
                              padding: "1px 6px", borderRadius: 4, background: "#eef2ff",
                              fontWeight: 600, whiteSpace: "nowrap",
                              transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "#e0e7ff")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "#eef2ff")}
                      >
                          <LinkIcon /> Open
                      </a>
                  )}
              </span>
              {item.hint && (
                  <span style={{ display: "block", fontSize: 12, color: "#8b5cf6", marginTop: 3, lineHeight: 1.4, fontStyle: "italic" }}>
                      ↳ {item.hint}
                  </span>
              )}
          </span>
      </div>
  );
}

function PhaseCard({ phase, progress, onToggle, isExpanded, onExpand }) {
    const completed = phase.items.filter((i) => progress[i.id]).length;
    const total = phase.items.length;
    const percent = total > 0 ? (completed / total) * 100 : 0;
    const pri = PRIORITY_CONFIG[phase.priority];
    const isDone = completed === total;

    return (
        <div
            style={{
                background: "white",
                borderRadius: 16,
                border: isDone ? "1px solid #bbf7d0" : "1px solid #e2e8f0",
                overflow: "hidden",
                transition: "all 0.3s ease",
                boxShadow: isExpanded ? "0 8px 30px rgba(0,0,0,0.08)" : "0 1px 3px rgba(0,0,0,0.04)",
            }}
        >
            <div
                onClick={onExpand}
                style={{
                    display: "flex", alignItems: "center", gap: 16, padding: "18px 24px",
                    cursor: "pointer", userSelect: "none",
                    background: isDone ? "#f0fdf4" : "white",
                }}
            >
                <ProgressRing percent={percent} />
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                            Phase {phase.phase}
                        </span>
                        <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: pri.bg, color: pri.color, fontWeight: 600 }}>
                            {pri.icon} {pri.label}
                        </span>
                        <span style={{ fontSize: 12, color: "#94a3b8" }}>{phase.timeEstimate}</span>
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: "#0f172a", marginTop: 4 }}>{phase.title}</div>
                    <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{phase.module}</div>
                </div>
                <div style={{ fontSize: 13, color: "#64748b", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {completed}/{total}
                </div>
                <svg
                    width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transition: "transform 0.3s ease", transform: isExpanded ? "rotate(180deg)" : "rotate(0)" }}
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </div>

          {isExpanded && (
              <div style={{ padding: "0 24px 20px", borderTop: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, marginBottom: 8 }}>
                      <p style={{ fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.6, flex: 1 }}>{phase.description}</p>
                      {phase.moduleUrl && (
                          <a
                              href={phase.moduleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              style={{
                                  display: "inline-flex", alignItems: "center", gap: 5,
                                  fontSize: 12, color: "#4f46e5", textDecoration: "none",
                                  padding: "6px 12px", borderRadius: 8, background: "#eef2ff",
                                  fontWeight: 600, whiteSpace: "nowrap", border: "1px solid #e0e7ff",
                                  transition: "all 0.15s", flexShrink: 0,
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#e0e7ff"; e.currentTarget.style.borderColor = "#c7d2fe"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "#eef2ff"; e.currentTarget.style.borderColor = "#e0e7ff"; }}
                          >
                              <LinkIcon /> Open module
                          </a>
                      )}
                  </div>
                  <div style={{ background: "#faf5ff", borderRadius: 10, padding: "10px 14px", marginBottom: 16, borderLeft: "3px solid #8b5cf6" }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#7c3aed" }}>🔗 Connection to your accent conversion work</span>
                      <p style={{ fontSize: 13, color: "#6d28d9", margin: "4px 0 0", lineHeight: 1.5 }}>{phase.connectionToWork}</p>
                  </div>
                  <div>
                      {phase.items.map((item) => (
                          <CheckItem key={item.id} item={item} checked={!!progress[item.id]} onToggle={() => onToggle(item.id)} />
                      ))}
                  </div>
              </div>
          )}
      </div>
  );
}

export default function SLPRoadmap() {
    const { progress, save, loaded } = useStorage();
    const [expanded, setExpanded] = useState({});
    const [resetConfirm, setResetConfirm] = useState(false);

    const totalItems = COURSE_DATA.reduce((s, p) => s + p.items.length, 0);
    const totalDone = COURSE_DATA.reduce((s, p) => s + p.items.filter((i) => progress[i.id]).length, 0);
    const globalPercent = totalItems > 0 ? (totalDone / totalItems) * 100 : 0;

    const toggle = (itemId) => {
        const next = { ...progress, [itemId]: !progress[itemId] };
        if (!next[itemId]) delete next[itemId];
        save(next);
    };

    const handleReset = () => {
        if (resetConfirm) {
            save({});
            setResetConfirm(false);
        } else {
            setResetConfirm(true);
            setTimeout(() => setResetConfirm(false), 3000);
        }
    };

    if (!loaded) {
        return (
            <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
                <div style={{ fontSize: 16, color: "#94a3b8" }}>Loading progress…</div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
            <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

          <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)", padding: "40px 24px 32px", color: "white" }}>
              <div style={{ maxWidth: 720, margin: "0 auto" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <a
                          href="https://learnius.com/slp"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", color: "#94a3b8", letterSpacing: "0.08em", textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#e2e8f0")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
                      >
                          LEARNIUS 2025-26 <LinkIcon />
                      </a>
                  </div>
                  <h1 style={{ fontSize: 30, fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.02em" }}>
                      Spoken Language Processing
                  </h1>
                  <p style={{ fontSize: 14, color: "#94a3b8", margin: 0 }}>
                      Profs. Oliveira, Abad & Martins · ~6–9 weeks · Tailored for accent conversion work
                  </p>

                  <div style={{ marginTop: 24 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                          <span style={{ fontSize: 14, fontWeight: 600 }}>Overall Progress</span>
                          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 14, color: "#94a3b8" }}>
                              {totalDone} / {totalItems} tasks
                          </span>
                      </div>
                      <div style={{ height: 8, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                          <div
                              style={{
                                  height: "100%", borderRadius: 99,
                                  width: `${globalPercent}%`,
                                  background: globalPercent === 100 ? "#22c55e" : "linear-gradient(90deg, #f59e0b, #f97316)",
                                  transition: "width 0.6s ease",
                              }}
                          />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                          <span style={{ fontSize: 24, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>
                              {Math.round(globalPercent)}%
                          </span>
                          {globalPercent === 100 && (
                              <span style={{ fontSize: 14, color: "#22c55e", fontWeight: 600, alignSelf: "center" }}>
                                  🎉 Course Complete!
                              </span>
                          )}
                      </div>
                  </div>
              </div>
          </div>

          <div style={{ background: "white", borderBottom: "1px solid #e2e8f0", padding: "14px 24px", overflowX: "auto" }}>
              <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap" }}>
                  {COURSE_DATA.map((phase) => {
                      const done = phase.items.filter((i) => progress[i.id]).length;
                      const total = phase.items.length;
                      const pct = total > 0 ? (done / total) * 100 : 0;
                      return (
                          <button
                              key={phase.id}
                              onClick={() => setExpanded((e) => ({ ...e, [phase.id]: !e[phase.id] }))}
                              style={{
                                  display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
                                  borderRadius: 99, border: "1px solid #e2e8f0", background: pct === 100 ? "#f0fdf4" : "#fafafa",
                                  cursor: "pointer", fontSize: 12, fontWeight: 600, color: pct === 100 ? "#16a34a" : "#64748b",
                                  whiteSpace: "nowrap", fontFamily: "inherit",
                                  transition: "all 0.2s",
                              }}
                          >
                              <span style={{ width: 8, height: 8, borderRadius: 99, background: pct === 100 ? "#22c55e" : pct > 0 ? "#f59e0b" : "#e2e8f0" }} />
                              P{phase.phase}
                          </button>
                      );
                  })}
              </div>
          </div>

          <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 16px 80px", display: "flex", flexDirection: "column", gap: 12 }}>
              {COURSE_DATA.map((phase) => (
                  <PhaseCard
                      key={phase.id}
                      phase={phase}
                      progress={progress}
                      onToggle={toggle}
                      isExpanded={!!expanded[phase.id]}
                      onExpand={() => setExpanded((e) => ({ ...e, [phase.id]: !e[phase.id] }))}
                  />
              ))}

              <div style={{
                  borderRadius: 16, border: "2px dashed #e2e8f0", padding: "24px",
                  textAlign: "center", color: "#94a3b8",
              }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>📡</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#64748b" }}>Modules 6–8 — Not Yet Published</div>
                  <p style={{ fontSize: 13, margin: "8px 0 0", lineHeight: 1.6, maxWidth: 480, marginInline: "auto" }}>
                      Likely covers ASR (HMMs, CTC, Conformer, Whisper), Language Models, and Speaker Recognition.
                      The ASR module will be especially relevant for your HuBERT encoder and CTC loss tuning.
                  </p>
              </div>

              <div style={{ textAlign: "center", marginTop: 16 }}>
                  <button
                      onClick={handleReset}
                      style={{
                          background: "none", border: "1px solid #fecaca", borderRadius: 8,
                          padding: "8px 20px", fontSize: 13, color: resetConfirm ? "#dc2626" : "#f87171",
                          cursor: "pointer", fontFamily: "inherit", fontWeight: 500,
                          transition: "all 0.2s",
                      }}
                  >
                      {resetConfirm ? "Click again to confirm reset" : "Reset all progress"}
                  </button>
              </div>
          </div>
      </div>
  );
}