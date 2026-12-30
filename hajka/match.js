export const normalize = s => s.toLowerCase().replace(/đ/g, "dj")
  .normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

// Traži odgovor bilo gdje u izgovorenom ("mislim da je Ivo Andrić"). Jedna greška na svakih 5 slova;
// brojevi i kratke riječi moraju biti tačni.
export function matches(heard, accepted) {
  const words = normalize(heard).split(" ").filter(Boolean);
  return accepted.some(answer => {
    const parts = normalize(answer).split(" "), target = parts.join("");
    const numberWords = /deset|naest/.test(target);  // "osamdeset devete" nije "osamdeset četvrte"
    const allowed = /\d/.test(target) ? 0 : numberWords ? 1 : Math.floor(target.length / 5);
    for (let size = 1; size <= parts.length + 2; size++)
      for (let i = 0; i + size <= words.length; i++)
        if (distance(words.slice(i, i + size).join(""), target) <= allowed) return true;
    return false;
  });
}

// Poštapalice i „Hvala.” (model je izmisli na tišinu) ne računaju se kao početak odgovora.
const NOISE = /^(h*m+|e+|a+|h?e+m+|ovaj|hvala)$/;
export const isAnswer = heard => normalize(heard).split(" ").some(w => w && !NOISE.test(w));

export const isSkip = heard => normalize(heard).split(" ").includes("dalje");
