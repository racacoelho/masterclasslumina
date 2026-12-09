import paraQuemESalao from '@/assets/para-quem-e-salao.webp';

export const TargetAudienceSection = () => {
  const audiences = [
    { title: 'profissionais de extensão capilar.', text: 'Para quem já trabalha com extensões e busca mais precisão e consistência.' },
    { title: 'cabeleireiros.', text: 'Para quem já trabalha com extensões e quer integrar a harmonização capilar aos seus serviços.' },
    { title: 'salões.', text: 'Para equipes que já aplicam extensões e buscam padronizar o atendimento profissional.' },
  ];

  return (
    <section id="para-quem" className="bg-secondary">
      <div className="grid grid-cols-1 lg:grid-cols-[50fr_50fr] items-stretch">
        <div className="order-2 lg:order-1 flex items-center px-7 py-20 md:px-12 lg:pl-16 xl:pl-24 lg:pr-20 lg:py-40">
          <div className="max-w-[36rem] lumina-reveal">
            <p className="lumina-eyebrow">Para quem é</p>
            <h2 className="lumina-h2 mt-7 lowercase">para profissionais que querem construir resultado, não apenas aplicar extensão.</h2>
            <div className="mt-12 border-t border-foreground/15">
              {audiences.map((audience) => (
                <article key={audience.title} className="border-b border-foreground/15 py-6">
                  <h3 className="font-serif text-[1.35rem] lowercase">{audience.title}</h3>
                  <p className="lumina-body mt-3">{audience.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative min-h-[58vh] lg:min-h-[92vh]">
          <img
            src={paraQuemESalao}
            alt="Profissional avalia o caimento das mechas iluminadas de uma cliente no salão"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};
