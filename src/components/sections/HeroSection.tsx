import { useEffect, useRef } from 'react';
import heroVideoMobile from '@/assets/hero-video-iphone-v2.mp4';
import heroFirstFrame from '@/assets/hero-first-frame.jpg';
import { getCheckoutUrl } from '@/lib/checkout';
import { trackCheckout, trackEvent } from '@/lib/tracking';

export const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Reforça os atributos exigidos pelo Safari antes de solicitar autoplay.
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const tryPlay = () => {
      if (document.visibilityState === 'hidden') return;
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => undefined);
    };

    tryPlay();
    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    window.addEventListener('pageshow', tryPlay);
    window.addEventListener('focus', tryPlay);
    document.addEventListener('visibilitychange', tryPlay);
    // Em restrições de autoplay do iOS, a primeira interação libera a reprodução.
    const onInteract = () => tryPlay();
    document.addEventListener('touchstart', onInteract, { passive: true });
    document.addEventListener('click', onInteract);

    return () => {
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('pageshow', tryPlay);
      window.removeEventListener('focus', tryPlay);
      document.removeEventListener('visibilitychange', tryPlay);
      document.removeEventListener('touchstart', onInteract);
      document.removeEventListener('click', onInteract);
    };
  }, []);

  const scrollToContent = () => {
    document.querySelector('#conteudo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-foreground min-h-[92svh] lg:min-h-[94vh] flex items-end lg:items-center"
    >
      {/* Vídeo full-bleed */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          poster={heroFirstFrame}
          aria-label="Aplicação de mecha de fita adesiva junto à raiz"
          className="absolute inset-0 w-full h-full origin-center scale-[1.15] object-cover object-[55%_center] lg:object-[48%_center]"
          src={heroVideoMobile}
        />

        {/* Escurecimento — base uniforme + reforço atrás do texto */}
        <div className="absolute inset-0 bg-foreground/60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/35 to-foreground/45 lg:bg-gradient-to-r lg:from-foreground/85 lg:via-foreground/45 lg:to-foreground/10 pointer-events-none" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 w-full lumina-container pt-32 pb-16 md:pb-20 lg:py-32">
        <div className="max-w-[36rem] md:max-w-[52rem] animate-fade-in">
          <p className="lumina-eyebrow text-background/70">Formação Profissional Dermasilk™</p>

          <h1 className="lumina-display text-[2.4rem] sm:text-[clamp(2.65rem,6.7vw,5.7rem)] text-background mt-6 lowercase">
            domine o método.
            <br />
            <span className="text-background/75">projete o resultado.</span>
          </h1>

          <p className="lumina-lead text-background/75 mt-7 max-w-[30rem]">
            Formação 100% online para quem já aplica fita adesiva. Do diagnóstico ao acabamento, no Sistema Dermasilk™.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <a href={getCheckoutUrl()} target="_blank" rel="noopener noreferrer" className="lumina-btn-light" onClick={trackCheckout}>
              quero me capacitar
            </a>
            <button
              className="lumina-link-quiet text-left text-background/65 hover:text-background"
              onClick={() => {
                trackEvent('view_curriculum');
                scrollToContent();
              }}
            >
              conhecer a formação
            </button>
          </div>

          <div className="mt-8 max-w-[30rem] border-t border-background/20 pt-5">
            <p className="text-[0.875rem] font-light leading-relaxed text-background/75">
              R$247 à vista ou 4x de R$67,23 no cartão
            </p>
            <p className="mt-2 text-[0.875rem] font-light leading-relaxed text-background/75">
              certificado digital · acesso vitalício · garantia de 30 dias
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
