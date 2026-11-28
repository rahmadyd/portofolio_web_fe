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

        {/* Right Column - AI Neural Network Visualization */}
        <div className="hidden lg:flex items-center justify-center relative h-[600px] w-full">
          {/* Subtle gradient orbs */}
          <div className="absolute top-[8%] right-[12%] w-72 h-72 rounded-full bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-[10%] left-[8%] w-64 h-64 rounded-full bg-gradient-to-tl from-cyan-500/8 via-blue-500/5 to-transparent blur-3xl animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute top-[40%] right-[5%] w-48 h-48 rounded-full bg-gradient-to-br from-purple-500/6 via-pink-500/3 to-transparent blur-2xl animate-pulse-slow animation-delay-4000"></div>

          {/* Neural Network Nodes & Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 600" preserveAspectRatio="none">
            <defs>
              <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A6182E" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#8A0F23" stopOpacity="0.7"/>
              </linearGradient>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A6182E" stopOpacity="0.3"/>
                <stop offset="50%" stopColor="#A6182E" stopOpacity="0.15"/>
                <stop offset="100%" stopColor="#A6182E" stopOpacity="0.05"/>
              </linearGradient>
              <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A6182E" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#A6182E" stopOpacity="0"/>
              </linearGradient>
              <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="8" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Background subtle grid pattern */}
            <g opacity="0.03">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#A6182E" strokeWidth="0.5"/>
              </pattern>
              <rect width="500" height="600" fill="url(#grid)"/>
            </g>

            {/* Layer 1 - Input nodes (left) */}
            <g className="layer-nodes" filter="url(#nodeGlow)">
              <circle cx="80" cy="120" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="0s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="0s"/>
              </circle>
              <circle cx="80" cy="220" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="0.5s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="0.5s"/>
              </circle>
              <circle cx="80" cy="320" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="1s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="1s"/>
              </circle>
              <circle cx="80" cy="420" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="1.5s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="1.5s"/>
              </circle>
              <circle cx="80" cy="500" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="2s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="2s"/>
              </circle>
            </g>

            {/* Layer 2 - Hidden nodes (middle-left) */}
            <g className="layer-nodes" filter="url(#nodeGlow)">
              <circle cx="180" cy="170" r="12" fill="url(#nodeGradient)" opacity="0.8">
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.5s" repeatCount="indefinite" begin="0.3s"/>
                <animate attributeName="r" values="12;14;12" dur="2.5s" repeatCount="indefinite" begin="0.3s"/>
              </circle>
              <circle cx="180" cy="270" r="12" fill="url(#nodeGradient)" opacity="0.8">
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.5s" repeatCount="indefinite" begin="0.8s"/>
                <animate attributeName="r" values="12;14;12" dur="2.5s" repeatCount="indefinite" begin="0.8s"/>
              </circle>
              <circle cx="180" cy="370" r="12" fill="url(#nodeGradient)" opacity="0.8">
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.5s" repeatCount="indefinite" begin="1.3s"/>
                <animate attributeName="r" values="12;14;12" dur="2.5s" repeatCount="indefinite" begin="1.3s"/>
              </circle>
              <circle cx="180" cy="450" r="12" fill="url(#nodeGradient)" opacity="0.8">
                <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2.5s" repeatCount="indefinite" begin="1.8s"/>
                <animate attributeName="r" values="12;14;12" dur="2.5s" repeatCount="indefinite" begin="1.8s"/>
              </circle>
            </g>

            {/* Layer 3 - Hidden nodes (middle-right) */}
            <g className="layer-nodes" filter="url(#nodeGlow)">
              <circle cx="300" cy="140" r="11" fill="url(#nodeGradient)" opacity="0.75">
                <animate attributeName="opacity" values="0.45;0.85;0.45" dur="2.8s" repeatCount="indefinite" begin="0.6s"/>
                <animate attributeName="r" values="11;13;11" dur="2.8s" repeatCount="indefinite" begin="0.6s"/>
              </circle>
              <circle cx="300" cy="240" r="11" fill="url(#nodeGradient)" opacity="0.75">
                <animate attributeName="opacity" values="0.45;0.85;0.45" dur="2.8s" repeatCount="indefinite" begin="1.1s"/>
                <animate attributeName="r" values="11;13;11" dur="2.8s" repeatCount="indefinite" begin="1.1s"/>
              </circle>
              <circle cx="300" cy="340" r="11" fill="url(#nodeGradient)" opacity="0.75">
                <animate attributeName="opacity" values="0.45;0.85;0.45" dur="2.8s" repeatCount="indefinite" begin="1.6s"/>
                <animate attributeName="r" values="11;13;11" dur="2.8s" repeatCount="indefinite" begin="1.6s"/>
              </circle>
              <circle cx="300" cy="440" r="11" fill="url(#nodeGradient)" opacity="0.75">
                <animate attributeName="opacity" values="0.45;0.85;0.45" dur="2.8s" repeatCount="indefinite" begin="2.1s"/>
                <animate attributeName="r" values="11;13;11" dur="2.8s" repeatCount="indefinite" begin="2.1s"/>
              </circle>
              <circle cx="300" cy="520" r="11" fill="url(#nodeGradient)" opacity="0.75">
                <animate attributeName="opacity" values="0.45;0.85;0.45" dur="2.8s" repeatCount="indefinite" begin="2.6s"/>
                <animate attributeName="r" values="11;13;11" dur="2.8s" repeatCount="indefinite" begin="2.6s"/>
              </circle>
            </g>

            {/* Layer 4 - Output nodes (right) */}
            <g className="layer-nodes" filter="url(#nodeGlow)">
              <circle cx="420" cy="200" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="0.9s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="0.9s"/>
              </circle>
              <circle cx="420" cy="300" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="1.4s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="1.4s"/>
              </circle>
              <circle cx="420" cy="400" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="1.9s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="1.9s"/>
              </circle>
              <circle cx="420" cy="480" r="10" fill="url(#nodeGradient)" opacity="0.7">
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" begin="2.4s"/>
                <animate attributeName="r" values="10;12;10" dur="3s" repeatCount="indefinite" begin="2.4s"/>
              </circle>
            </g>

            {/* Connections - Layer 1 to 2 */}
            <g stroke="url(#lineGradient)" strokeWidth="0.8" opacity="0.4" filter="url(#softGlow)">
              <line x1="90" y1="120" x2="170" y2="170">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="0s"/>
              </line>
              <line x1="90" y1="120" x2="170" y2="270">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="0.2s"/>
              </line>
              <line x1="90" y1="220" x2="170" y2="170">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="0.4s"/>
              </line>
              <line x1="90" y1="220" x2="170" y2="270">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="0.6s"/>
              </line>
              <line x1="90" y1="220" x2="170" y2="370">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.4s" repeatCount="indefinite" begin="0.8s"/>
              </line>
              <line x1="90" y1="320" x2="170" y2="270">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="1s"/>
              </line>
              <line x1="90" y1="320" x2="170" y2="370">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="1.2s"/>
              </line>
              <line x1="90" y1="320" x2="170" y2="450">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.4s" repeatCount="indefinite" begin="1.4s"/>
              </line>
              <line x1="90" y1="420" x2="170" y2="370">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="1.6s"/>
              </line>
              <line x1="90" y1="420" x2="170" y2="450">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="1.8s"/>
              </line>
              <line x1="90" y1="500" x2="170" y2="450">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="2s"/>
              </line>
            </g>

            {/* Connections - Layer 2 to 3 */}
            <g stroke="url(#lineGradient)" strokeWidth="0.8" opacity="0.4" filter="url(#softGlow)">
              <line x1="192" y1="170" x2="288" y2="140">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" begin="0.3s"/>
              </line>
              <line x1="192" y1="170" x2="288" y2="240">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" begin="0.5s"/>
              </line>
              <line x1="192" y1="270" x2="288" y2="140">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" begin="0.7s"/>
              </line>
              <line x1="192" y1="270" x2="288" y2="240">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" begin="0.9s"/>
              </line>
              <line x1="192" y1="270" x2="288" y2="340">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" begin="1.1s"/>
              </line>
              <line x1="192" y1="370" x2="288" y2="240">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" begin="1.3s"/>
              </line>
              <line x1="192" y1="370" x2="288" y2="340">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" begin="1.5s"/>
              </line>
              <line x1="192" y1="370" x2="288" y2="440">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.2s" repeatCount="indefinite" begin="1.7s"/>
              </line>
              <line x1="192" y1="450" x2="288" y2="340">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.2s" repeatCount="indefinite" begin="1.9s"/>
              </line>
              <line x1="192" y1="450" x2="288" y2="440">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" begin="2.1s"/>
              </line>
              <line x1="192" y1="450" x2="288" y2="520">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.2s" repeatCount="indefinite" begin="2.3s"/>
              </line>
            </g>

            {/* Connections - Layer 3 to 4 */}
            <g stroke="url(#lineGradient)" strokeWidth="0.8" opacity="0.4" filter="url(#softGlow)">
              <line x1="311" y1="140" x2="410" y2="200">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="0.6s"/>
              </line>
              <line x1="311" y1="240" x2="410" y2="200">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="0.8s"/>
              </line>
              <line x1="311" y1="240" x2="410" y2="300">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="1s"/>
              </line>
              <line x1="311" y1="340" x2="410" y2="200">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.4s" repeatCount="indefinite" begin="1.2s"/>
              </line>
              <line x1="311" y1="340" x2="410" y2="300">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="1.4s"/>
              </line>
              <line x1="311" y1="340" x2="410" y2="400">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="1.6s"/>
              </line>
              <line x1="311" y1="440" x2="410" y2="300">
                <animate attributeName="strokeOpacity" values="0.1;0.3;0.1" dur="2.4s" repeatCount="indefinite" begin="1.8s"/>
              </line>
              <line x1="311" y1="440" x2="410" y2="400">
                <animate attributeName="strokeOpacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" begin="2s"/>
              </line>
              <line x1="311" y1="440" x2="410" y2="480">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="2.2s"/>
              </line>
              <line x1="311" y1="520" x2="410" y2="480">
                <animate attributeName="strokeOpacity" values="0.1;0.4;0.1" dur="2.2s" repeatCount="indefinite" begin="2.4s"/>
              </line>
            </g>

            {/* Floating data particles */}
            <g fill="#A6182E" opacity="0.5">
              <circle cx="120" cy="80" r="2">
                <animate attributeName="cy" values="80;60;80" dur="4s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="0;0.6;0" dur="4s" repeatCount="indefinite"/>
              </circle>
              <circle cx="200" cy="60" r="1.5">
                <animate attributeName="cy" values="60;40;60" dur="3.5s" repeatCount="indefinite" begin="1s"/>
                <animate attributeName="opacity" values="0;0.5;0" dur="3.5s" repeatCount="indefinite" begin="1s"/>
              </circle>
              <circle cx="280" cy="80" r="2">
                <animate attributeName="cy" values="80;60;80" dur="4.2s" repeatCount="indefinite" begin="0.5s"/>
                <animate attributeName="opacity" values="0;0.6;0" dur="4.2s" repeatCount="indefinite" begin="0.5s"/>
              </circle>
              <circle cx="360" cy="100" r="1.5">
                <animate attributeName="cy" values="100;80;100" dur="3.8s" repeatCount="indefinite" begin="1.5s"/>
                <animate attributeName="opacity" values="0;0.5;0" dur="3.8s" repeatCount="indefinite" begin="1.5s"/>
              </circle>
              <circle cx="150" cy="520" r="2">
                <animate attributeName="cy" values="520;540;520" dur="4s" repeatCount="indefinite" begin="2s"/>
                <animate attributeName="opacity" values="0;0.6;0" dur="4s" repeatCount="indefinite" begin="2s"/>
              </circle>
              <circle cx="250" cy="560" r="1.5">
                <animate attributeName="cy" values="560;580;560" dur="3.5s" repeatCount="indefinite" begin="2.5s"/>
                <animate attributeName="opacity" values="0;0.5;0" dur="3.5s" repeatCount="indefinite" begin="2.5s"/>
              </circle>
              <circle cx="350" cy="540" r="2">
                <animate attributeName="cy" values="540;560;540" dur="4.2s" repeatCount="indefinite" begin="1.8s"/>
                <animate attributeName="opacity" values="0;0.6;0" dur="4.2s" repeatCount="indefinite" begin="1.8s"/>
              </circle>
              <circle cx="430" cy="520" r="1.5">
                <animate attributeName="cy" values="520;500;520" dur="3.8s" repeatCount="indefinite" begin="0.8s"/>
                <animate attributeName="opacity" values="0;0.5;0" dur="3.8s" repeatCount="indefinite" begin="0.8s"/>
              </circle>
            </g>

            {/* Central accent - larger glowing node */}
            <circle cx="250" cy="300" r="20" fill="url(#glowGradient)" filter="url(#softGlow)" opacity="0.3">
              <animate attributeName="r" values="18;24;18" dur="4s" repeatCount="indefinite" begin="0s"/>
              <animate attributeName="opacity" values="0.15;0.35;0.15" dur="4s" repeatCount="indefinite" begin="0s"/>
            </circle>
            <circle cx="250" cy="300" r="12" fill="url(#nodeGradient)" filter="url(#nodeGlow)" opacity="0.9">
              <animate attributeName="r" values="10;14;10" dur="3s" repeatCount="indefinite" begin="0.5s"/>
              <animate attributeName="opacity" values="0.7;1;0.7" dur="3s" repeatCount="indefinite" begin="0.5s"/>
            </circle>
          </svg>

          {/* Subtle geometric accents */}
          <div className="absolute top-[15%] left-[8%] w-24 h-24 border border-blue/10 rounded-lg rotate-[15deg] animate-float-slow"></div>
          <div className="absolute top-[20%] right-[8%] w-16 h-16 border border-blue/10 rounded-full rotate-[-10deg] animate-float-slow animation-delay-1000"></div>
          <div className="absolute bottom-[18%] left-[5%] w-20 h-20 border border-blue/10 rounded-[50%] rotate-[25deg] animate-float-slow animation-delay-2000"></div>
          <div className="absolute bottom-[12%] right-[12%] w-12 h-12 border border-blue/10 rounded-lg rotate-[-20deg] animate-float-slow animation-delay-3000"></div>

          {/* Thin connecting lines between geometric shapes */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 600" preserveAspectRatio="none">
            <line x1="60" y1="120" x2="120" y2="60" stroke="#A6182E" strokeWidth="0.5" strokeDasharray="8,4" opacity="0.15" />
            <line x1="440" y1="140" x2="480" y2="80" stroke="#A6182E" strokeWidth="0.5" strokeDasharray="8,4" opacity="0.15" />
            <line x1="50" y1="520" x2="110" y2="560" stroke="#A6182E" strokeWidth="0.5" strokeDasharray="8,4" opacity="0.15" />
            <line x1="420" y1="540" x2="480" y2="580" stroke="#A6182E" strokeWidth="0.5" strokeDasharray="8,4" opacity="0.15" />
          </svg>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
