import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="pt-[168px] pb-[100px] hero-bg md:pt-[140px] md:pb-[70px] relative overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          {/* Left Column - Content */}
          <div className="max-w-[680px]">
          <span className="inline-flex items-center gap-2 font-mono text-[12.5px] tracking-[0.06em] text-blue bg-[rgba(166,24,46,0.08)] border border-blue-line py-1.5 px-3 rounded-full mb-[22px] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow animate-blink"></span>
            {t({ id: 'Tersedia untuk peluang baru', en: 'Available for new opportunities' })}
          </span>
          <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.05] mb-5">
            Rahmad Hidayad,<br />
            <span className="text-blue">{t({ id: 'AI Engineer', en: 'AI Engineer' })}</span> | {t({ id: 'Computer Vision & Sistem LLM/RAG', en: 'LLM/RAG Systems' })}
          </h1>
          <p className="text-[17px] text-ink-soft max-w-[540px] mb-[30px] leading-relaxed">
            {t({ 
              id: 'AI Engineer dengan pengalaman langsung membangun sistem LLM/RAG, mulai dari perancangan prompt dan evaluasi hingga deployment. Membangun backend proof-of-concept analisis akar masalah (root-cause analysis) untuk log telekomunikasi (FastAPI + Groq) dan chatbot RAG berbahasa Indonesia (LangChain, FAISS, Mistral 7B via Ollama), serta pengalaman computer vision (skripsi YOLOv7, mentoring YOLOv8). Berfokus pada aplikasi LLM yang andal dengan Python.',
              en: 'AI Engineer with hands-on experience building LLM/RAG systems, from prompt design and evaluation through deployment. Built a proof-of-concept root-cause-analysis backend for telco logs (FastAPI + Groq) and an Indonesian-language RAG chatbot (LangChain, FAISS, Mistral 7B via Ollama), with additional computer vision experience (YOLOv7 thesis, YOLOv8 mentoring). Focused on reliable LLM applications in Python.'
            })}
          </p>
          <div className="flex gap-[14px] flex-wrap mb-[36px]">
            <a 
              href="/projects" 
              className="py-[13px] px-6 rounded-[10px] font-semibold text-[14.5px] inline-flex items-center gap-2 transition-all duration-200 border-[1.5px] border-transparent bg-blue text-white hover:bg-blue-deep hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(166,24,46,0.5)]"
            >
              {t({ id: 'Lihat Proyek', en: 'View Projects' })} →
            </a>
            <a 
              href="https://drive.google.com/file/d/1jCS6BB8QuGm4UKpnJ_mhY1Uq4j_3GiyU/view?usp=sharing" 
              target="_blank"
              rel="noopener noreferrer"
              className="group py-[13px] px-6 rounded-[10px] font-semibold text-[14.5px] inline-flex items-center gap-2 transition-all duration-200 border-[1.5px] border-border-custom text-ink bg-white hover:border-yellow-deep hover:text-blue-deep hover:bg-yellow-soft hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(138,15,35,0.35)] relative overflow-hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 stroke-current transition-transform duration-250 group-hover:translate-x-0.5">
                <path d="M12 2v13m0 0l-4-4m4 4l4-4M4 19h16" />
              </svg>
              {t({ id: 'Download CV', en: 'Download CV' })}
            </a>
          </div>
          <div className="flex gap-[10px] flex-wrap">
            <span className="text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Bengkulu, Indonesia
            </span>
            <a 
              href="mailto:rahmad.hidayad.work@gmail.com"
              className="group text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom transition-all duration-200 hover:text-blue hover:border-blue-line hover:bg-white-soft hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0 transition-stroke duration-200 group-hover:stroke-blue">
                <path d="M3.5 6.5h17v11h-17z" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </svg>
              rahmad.hidayad.work@gmail.com
            </a>
            <a 
              href="tel:+6285777145179"
              className="group text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom transition-all duration-200 hover:text-blue hover:border-blue-line hover:bg-white-soft hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0 transition-stroke duration-200 group-hover:stroke-blue">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +62-857-7714-5179
            </a>
            <a 
              href="https://rahmadyd.my.id" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom transition-all duration-200 hover:text-blue hover:border-blue-line hover:bg-white-soft hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0 transition-stroke duration-200 group-hover:stroke-blue">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              rahmadyd.my.id
            </a>
            <a 
              href="https://github.com/rahmadyd" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom transition-all duration-200 hover:text-blue hover:border-blue-line hover:bg-white-soft hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0 transition-stroke duration-200 group-hover:stroke-blue">
                <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5v-1.94c-2.78.62-3.37-1.36-3.37-1.36-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .28.18.61.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
              </svg>
              github.com/rahmadyd
            </a>
            <a 
              href="https://linkedin.com/in/rahmadyd" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group text-[13.5px] font-medium text-ink-soft flex items-center gap-[7px] py-[9px] px-[14px] rounded-[9px] bg-white border border-border-custom transition-all duration-200 hover:text-blue hover:border-blue-line hover:bg-white-soft hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px] stroke-ink-faint shrink-0 transition-stroke duration-200 group-hover:stroke-blue">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M7.5 10.5v6M7.5 7.5v.01M12 16.5v-3.5c0-1.4 1-2.5 2.25-2.5S16.5 11.6 16.5 13v3.5M12 10.5v6" />
              </svg>
              linkedin.com/in/rahmadyd
            </a>
          </div>
        </div>

        {/* Right Column - AI / CV / LLM Floating Cards */}
        <div className="hidden lg:flex items-center justify-center relative h-[600px] w-full select-none">

          {/* Soft background glow */}
          <div className="absolute top-[10%] right-[10%] w-64 h-64 rounded-full bg-blue/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[10%] left-[10%] w-56 h-56 rounded-full bg-yellow/5 blur-3xl pointer-events-none" />

          {/* ── Card 1: LLM / RAG ── */}
          <div className="absolute top-[6%] left-[4%] w-[220px] bg-white border border-border-custom rounded-2xl shadow-custom p-4 animate-float-a">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue/10 flex items-center justify-center shrink-0">
                {/* brain / LLM icon */}
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5 stroke-blue">
                  <path d="M9.5 2a4.5 4.5 0 0 1 4.5 4.5v.5h1a3 3 0 0 1 0 6h-1v.5a4.5 4.5 0 0 1-9 0v-7A4.5 4.5 0 0 1 9.5 2z"/>
                  <path d="M14.5 7H16a3 3 0 0 1 0 6h-1.5"/>
                  <path d="M9 10h.01M9 14h.01"/>
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-ink tracking-wide uppercase">LLM / RAG</p>
                <p className="text-[10px] text-ink-faint">Language Models</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {['LangChain', 'FAISS', 'Groq API', 'Mistral 7B'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue/60 shrink-0" />
                  <span className="text-[11.5px] text-ink-soft">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Card 2: Computer Vision ── */}
          <div className="absolute top-[32%] right-[2%] w-[210px] bg-white border border-border-custom rounded-2xl shadow-custom p-4 animate-float-b">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-yellow/15 flex items-center justify-center shrink-0">
                {/* eye / CV icon */}
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5 stroke-yellow-deep">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-ink tracking-wide uppercase">Computer Vision</p>
                <p className="text-[10px] text-ink-faint">Object Detection</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {['YOLOv7', 'PyTorch', 'ONNX Runtime', 'OpenCV'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow/80 shrink-0" />
                  <span className="text-[11.5px] text-ink-soft">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Card 3: AI Stack ── */}
          <div className="absolute bottom-[8%] left-[8%] w-[215px] bg-white border border-border-custom rounded-2xl shadow-custom p-4 animate-float-c">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue/10 flex items-center justify-center shrink-0">
                {/* layers / stack icon */}
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5 stroke-blue">
                  <polygon points="12 2 22 8.5 12 15 2 8.5"/>
                  <polyline points="2 15.5 12 22 22 15.5"/>
                  <polyline points="2 12 12 18.5 22 12"/>
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-ink tracking-wide uppercase">AI Stack</p>
                <p className="text-[10px] text-ink-faint">Backend & Deploy</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {['FastAPI', 'Python', 'Sentence Transformers', 'Ollama'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue/60 shrink-0" />
                  <span className="text-[11.5px] text-ink-soft">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Center badge ── */}
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue to-blue-deep flex items-center justify-center shadow-[0_8px_32px_-8px_rgba(166,24,46,0.5)] animate-float-b">
              {/* neural / AI icon */}
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 stroke-white">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>
                <path d="M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>
              </svg>
            </div>
            <div className="text-center">
              <p className="text-[13px] font-bold text-ink tracking-wide">AI Engineer</p>
              <p className="text-[11px] text-ink-faint">LLM · RAG · Computer Vision</p>
            </div>
          </div>

        </div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
