/**
 * Formata valores numéricos para moeda brasileira (ex.: R$ 10,00).
 */
export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Normaliza nomes vindos do PDV/ERP (ex.: "CHOC.LACTA BOMBOM OURO BRANCO" ou espaços duplos)
 * mantendo siglas conhecidas e acentuação legível.
 */
export function normalizeProductName(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';

  const isMostlyUpper =
    cleaned.length > 3 &&
    cleaned === cleaned.toUpperCase() &&
    /[A-Z]/.test(cleaned);

  if (!isMostlyUpper) {
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  const keepUpper = new Set(['2L', '1L', 'ML', 'PET', 'LATA']);
  const lowercaseWords = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'com', 'sem', 'para']);

  return cleaned
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((word, index) => {
      const upper = word.toUpperCase();
      if (keepUpper.has(upper)) return upper;
      if (/^\d+(ml|l|g|kg)$/i.test(word)) return word.toLowerCase();
      const lower = word.toLowerCase();
      if (index > 0 && lowercaseWords.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function formatCPFInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function stripCPF(value: string): string {
  return value.replace(/\D/g, '');
}

export function isValidCPF(cpf: string): boolean {
  const digits = stripCPF(cpf);
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(digits[i]) * (10 - i);
  let check1 = (sum * 10) % 11;
  if (check1 === 10) check1 = 0;
  if (check1 !== Number(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(digits[i]) * (11 - i);
  let check2 = (sum * 10) % 11;
  if (check2 === 10) check2 = 0;
  return check2 === Number(digits[10]);
}

/**
 * Calcula pontos no programa de fidelidade Lileamar:
 * R$ 1,00 em itens participantes = 1 ponto (equivalente a R$ 0,10 de crédito).
 * 100 pontos acumulados liberam resgate no app.
 */
export function calculateLoyaltyPoints(amountBRL: number): number {
  return Math.floor(amountBRL);
}

export function pointsToBRL(points: number): number {
  return points * 0.1;
}
