import { useEffect } from "react";
import { CONTENT } from "../config/content";
import VideoPlayer from "../components/ui/VideoPlayer";
import { MessageSquare, ArrowRight, ChevronsDown } from "lucide-react";
import { fireConfetti } from "../utils/confetti";

// Icône WhatsApp officielle
function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.77 7.85 19.02L7.55 18.84L4.43 19.66L5.26 16.62L5.06 16.31C4.24 15.01 3.8 13.48 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.33C16.32 14.2 15.1 13.6 14.87 13.52C14.64 13.43 14.48 13.39 14.31 13.64C14.15 13.88 13.68 14.44 13.53 14.61C13.39 14.77 13.25 14.8 13 14.67C12.75 14.55 11.96 14.29 11.02 13.45C10.29 12.8 9.79 12 9.65 11.75C9.51 11.5 9.63 11.37 9.76 11.24C9.87 11.13 10.01 10.95 10.14 10.8C10.27 10.65 10.31 10.55 10.4 10.37C10.48 10.18 10.44 10.03 10.38 9.91C10.31 9.79 9.83 8.6 9.63 8.11C9.43 7.63 9.23 7.7 9.08 7.69C8.94 7.68 8.78 7.68 8.61 7.68C8.45 7.68 8.18 7.74 7.96 7.99C7.73 8.23 7.1 8.82 7.1 10.03C7.1 11.24 7.98 12.4 8.11 12.57C8.23 12.73 9.85 15.22 12.33 16.29C12.92 16.55 13.38 16.7 13.73 16.81C14.32 17 14.86 16.97 15.29 16.91C15.77 16.84 16.76 16.31 16.97 15.73C17.17 15.16 17.17 14.67 17.11 14.56C17.05 14.46 16.9 14.4 16.57 14.33Z" />
    </svg>
  );
}

export default function StrategyCall() {
  // 1. Confettis et scroll au top dès l'arrivée
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const timer = setTimeout(() => fireConfetti(), 350);
    return () => clearTimeout(timer);
  }, []);

  // 2. Numéro WhatsApp Site 2 (+243 978 730 311)
  const whatsappNumber = "243978730311";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Setting`;

  // 3. Récupération de la vidéo depuis CONTENT.videos.strategy.src
  const videoSrc =
    CONTENT?.videos?.strategy?.src ||
    "https://res.cloudinary.com/dnn2ptbgd/video/upload/v1796854400/Captions_B64B96_fx3klg.mp4";

  return (
    <main className="w-full min-h-[85vh] bg-transparent text-white px-3 sm:px-4 py-8 sm:py-14 relative overflow-x-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* --- 1. TITRE DE CÉLÉBRATION --- */}
        <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight mb-6 sm:mb-8 text-white drop-shadow-md">
          Bravo de passer <br className="hidden sm:block" /> à l'action !
        </h1>

        {/* --- 2. VIDÉO PLAYER PRINCIPAL --- */}
        <div className="w-full max-w-[340px] min-[400px]:max-w-[380px] sm:max-w-[450px] mx-auto mb-8 sm:mb-12 shadow-2xl">
          <VideoPlayer
            src={videoSrc}
            title={CONTENT?.videos?.strategy?.title || "Vidéo explicative"}
            priority={true}
          />
        </div>

        {/* --- 3. TITRE TRANSITION --- */}
        <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight leading-tight mb-5 sm:mb-6 text-white/90">
          Pour réserver ton appel stratégique
        </h2>

        {/* --- 4. CARTE PRINCIPALE : Instructions WhatsApp --- */}
        <div className="w-full bg-[#0d1018] border border-[#1f2536] rounded-2xl p-5 sm:p-8 text-center mb-6 sm:mb-8 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
          {/* Illustration visuelle Message -> WhatsApp */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5 text-[#38bdf8]">
            <MessageSquare
              size={22}
              strokeWidth={2.2}
              className="opacity-90 sm:w-6 sm:h-6"
            />
            <ArrowRight size={16} strokeWidth={2.5} className="opacity-50" />
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#25D366]" />
          </div>

          <p className="text-sm sm:text-base font-bold text-white/90 leading-relaxed mb-4">
            Envoie-moi le mot-clé sur WhatsApp :
          </p>

          {/* Badge Mot-Clé */}
          <div className="inline-block bg-[#006bb3]/20 border border-[#006bb3]/50 text-[#38bdf8] font-black text-2xl sm:text-3xl tracking-widest px-6 sm:px-10 py-3 rounded-xl shadow-inner mb-4 select-all">
            "SETTING"
          </div>

          <p className="text-[11px] sm:text-xs font-medium text-[#9aa3b8] leading-relaxed max-w-sm mx-auto">
            Clique sur le bouton ci-dessous, le message est déjà prêt à être
            envoyé.
          </p>
        </div>

        {/* --- 5. FLÈCHES D'ANIMATION DESCENDANTES --- */}
        <div className="flex flex-col items-center justify-center mb-5 text-[#38bdf8] animate-bounce">
          <ChevronsDown size={24} strokeWidth={2.5} className="sm:w-7 sm:h-7" />
        </div>

        {/* --- 6. BOUTON D'ACTION DIRECT (btn-shine 1 ligne) --- */}
        <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto pb-8">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 text-xs min-[360px]:text-sm sm:text-base font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-[0_10px_30px_rgba(0,107,179,0.35)] cursor-pointer active:scale-[0.98] whitespace-nowrap"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#25D366]" />
            <span className="whitespace-nowrap">Envoyer mon mot-clé</span>
            <span className="btn-arrow-circle shrink-0 !w-5 !h-5">
              <ArrowRight size={13} strokeWidth={3} />
            </span>
          </a>

          {/* Numéro officiel sans pastille clignotante */}
          <p className="mt-4 text-xs font-mono text-[#9aa3b8] tracking-wider select-all">
            +243 978 730 311
          </p>
        </div>
      </div>
    </main>
  );
}
