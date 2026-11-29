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

        {/* Right Column - Terminal Code Window */}
        <div className="hidden lg:flex items-center justify-center relative h-[600px] w-full">

          {/* Soft glow behind terminal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[360px] h-[360px] rounded-full bg-blue/[0.06] blur-3xl" />
          </div>

          {/* Terminal Window */}
          <div className="relative w-[440px] rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.4)] border border-white/[0.08]">

            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1c1f2e] border-b border-white/[0.06]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[12px] text-white/35 font-mono tracking-wide">rag_pipeline.py</span>
            </div>

            {/* Code body */}
            <div className="bg-[#0f1117] px-6 py-5 font-mono text-[12.5px] leading-[1.85]">

              {/* Comment */}
              <div className="text-[#6a737d]"># Retrieval-Augmented Generation — COVID-19</div>

              {/* Imports */}
              <div className="mt-1">
                <span className="text-[#c792ea]">from </span>
                <span className="text-[#e1e4e8]">langchain </span>
                <span className="text-[#c792ea]">import </span>
                <span className="text-[#79c0ff]">RAGChain</span>
              </div>
              <div>
                <span className="text-[#c792ea]">from </span>
                <span className="text-[#e1e4e8]">faiss </span>
                <span className="text-[#c792ea]">import </span>
                <span className="text-[#79c0ff]">VectorStore</span>
              </div>

              {/* Query */}
              <div className="mt-3">
                <span className="text-[#79c0ff]">query </span>
                <span className="text-[#e1e4e8]">= </span>
                <span className="text-[#a5d6ff]">"Apa gejala COVID-19?"</span>
              </div>
              <div>
                <span className="text-[#79c0ff]">docs  </span>
                <span className="text-[#e1e4e8]">= store.</span>
                <span className="text-[#ffa657]">search</span>
                <span className="text-[#e1e4e8]">(query, k=</span>
                <span className="text-[#f47067]">3</span>
                <span className="text-[#e1e4e8]">)</span>
              </div>
              <div>
                <span className="text-[#79c0ff]">answer</span>
                <span className="text-[#e1e4e8]">= chain.</span>
                <span className="text-[#ffa657]">invoke</span>
                <span className="text-[#e1e4e8]">(docs, query)</span>
              </div>

              {/* Divider */}
              <div className="mt-4 border-t border-white/[0.06] pt-4">
                <div className="text-[#6a737d]"># YOLOv7 — Elderly Detection</div>
                <div className="mt-1">
                  <span className="text-[#79c0ff]">result</span>
                  <span className="text-[#e1e4e8]"> = model.</span>
                  <span className="text-[#ffa657]">detect</span>
                  <span className="text-[#e1e4e8]">(frame)</span>
                </div>
                <div className="mt-1 text-[#6a737d]">
                  <span className="text-[#3fb950]">✓ </span>
                  <span>lansia  </span>
                  <span className="text-[#f47067]">conf=0.87  </span>
                  <span>box=[120,80,240,360]</span>
                </div>
                <div className="text-[#6a737d]">
                  <span className="text-[#3fb950]">✓ </span>
                  <span>muda    </span>
                  <span className="text-[#f47067]">conf=0.92  </span>
                  <span>box=[300,100,420,400]</span>
                </div>
              </div>

              {/* Result line + cursor */}
              <div className="mt-4 border-t border-white/[0.06] pt-3 flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#6a737d]">Retrieved in </span>
                <span className="text-[#3fb950]">0.43s</span>
                <span className="text-[#6a737d]"> · Inference </span>
                <span className="text-[#3fb950]">12ms</span>
                <span className="inline-block w-[7px] h-[14px] bg-[#79c0ff] ml-1 rounded-[1px] animate-blink" />
              </div>

            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
