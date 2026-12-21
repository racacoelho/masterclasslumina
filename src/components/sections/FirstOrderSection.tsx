import { WHATSAPP_URL } from '@/lib/contact';
import { trackEvent } from '@/lib/tracking';

const lead = 'Certificada, você não compra kit. Você monta a primeira construção.';

const paragraphs = [
  'Funciona assim: o seu primeiro pedido na Lumina são dois kits de 50 g, de duas bases diferentes, as duas que o seu Mapa indicou pra cadeira que você já tem. Não é a mesma base duas vezes. Porque a cliente que precisa de camuflagem e a cliente que precisa sumir não saem da mesma caixa.',
  'Preço de tabela profissional, sem desconto. E eu te explico o porquê: o desconto da Lumina não é pra quem chega. É pra quem volta.',
  'No segundo pedido, você leva a terceira base com condição de parceira, a condição Select. A partir daí você tem as três na gaveta e passa a escolher, não a adaptar.',
];

export const FirstOrderSection = () => {
  return (
    <section id="primeiro-pedido" className="lumina-dark lumina-section">
      <div className="lumina-container">
        <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-12 lg:gap-24">
          <div className="lumina-reveal">
            <h2 className="lumina-h2 lowercase text-background">depois da certificação, o primeiro pedido.</h2>
          </div>

          <div className="lumina-reveal">
            <p className="lumina-lead max-w-[46ch] text-background/85">{lead}</p>

            <div className="mt-8 space-y-6 md:space-y-7">
              {paragraphs.map((text, index) => (
                <p key={index} className="lumina-body max-w-[62ch] text-background/70">
                  {text}
                </p>
              ))}
            </div>

            <div className="mt-12">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lumina-btn-light"
                onClick={() => trackEvent('click_whatsapp')}
              >
                Quero saber qual par faz sentido pra minha cadeira
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
