export const CHECKOUT_BASE = 'https://pay.kiwify.com.br/hK6DKTn';

const CHECKOUT_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
  'gclid',
  'src',
  'sck',
] as const;

const STORAGE_KEY = 'lumina_checkout_params';

export const getCheckoutUrl = () => {
  if (typeof window === 'undefined') return CHECKOUT_BASE;

  const params = new URLSearchParams();

  try {
    const storedParams = new URLSearchParams(window.sessionStorage.getItem(STORAGE_KEY) ?? '');
    CHECKOUT_PARAMS.forEach((name) => {
      const value = storedParams.get(name);
      if (value !== null) params.set(name, value);
    });
  } catch {
    // O checkout continua funcionando quando o armazenamento está indisponível.
  }

  const pageParams = new URLSearchParams(window.location.search);
  CHECKOUT_PARAMS.forEach((name) => {
    const value = pageParams.get(name);
    if (value !== null) params.set(name, value);
  });

  try {
    if (params.toString()) {
      window.sessionStorage.setItem(STORAGE_KEY, params.toString());
    }
  } catch {
    // O checkout continua funcionando quando o armazenamento está indisponível.
  }

  const query = params.toString();
  return query ? `${CHECKOUT_BASE}?${query}` : CHECKOUT_BASE;
};
