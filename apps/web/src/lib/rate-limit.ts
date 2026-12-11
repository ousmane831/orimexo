import "server-only";

/**
 * Limiteur en mémoire, par clé (adresse IP), fenêtre glissante.
 * Protection « au mieux » contre l'envoi en masse par les formulaires : chaque instance
 * du serveur a son propre compteur. Au lot 2, la limite passera dans l'API (§ 14.5).
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 10 * 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);

  // Ménage pour éviter que la table ne grossisse indéfiniment.
  if (hits.size > 5_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return true;
}
