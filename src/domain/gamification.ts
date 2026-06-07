import type { Badge, Challenge, Dificultad, Mission } from './types';

export const XP_POR_DIFICULTAD: Record<Dificultad, number> = {
  facil: 10,
  media: 20,
  dificil: 30,
};

export const EMOJI_DIFICULTAD: Record<Dificultad, string> = {
  facil: '🟢',
  media: '🟡',
  dificil: '🔴',
};

export const ETIQUETA_DIFICULTAD: Record<Dificultad, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

/** XP necesaria para subir cada nivel. */
export const XP_POR_NIVEL = 100;

export function todayISO(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function horaActual(d: Date = new Date()): string {
  return `${`${d.getHours()}`.padStart(2, '0')}:${`${d.getMinutes()}`.padStart(2, '0')}`;
}

export function xpDeMision(m: Mission): number {
  return XP_POR_DIFICULTAD[m.dificultad];
}

/** Misiones completadas en una fecha dada. */
export function completadasEnFecha(missions: Mission[], fecha: string): Mission[] {
  return missions.filter((m) => m.completada && m.fecha === fecha);
}

/** Reto cumplido: se alcanzó la meta de misiones del día. */
export function retoCumplido(missions: Mission[], challenge: Challenge | null): boolean {
  if (!challenge || !challenge.activo) return false;
  return completadasEnFecha(missions, challenge.fecha).length >= challenge.metaMisiones;
}

export function progresoReto(missions: Mission[], challenge: Challenge | null): number {
  if (!challenge || !challenge.activo) return 0;
  return completadasEnFecha(missions, challenge.fecha).length;
}

/** XP total acumulada: misiones completadas + bonus del reto cumplido. */
export function totalXP(missions: Mission[], challenge: Challenge | null): number {
  const base = missions.filter((m) => m.completada).reduce((acc, m) => acc + xpDeMision(m), 0);
  const bonus = retoCumplido(missions, challenge) ? challenge!.bonusXP : 0;
  return base + bonus;
}

export interface NivelInfo {
  nivel: number;
  xpEnNivel: number;
  xpParaSiguiente: number;
  progreso: number; // 0..1
}

export function nivelDesdeXP(xp: number): NivelInfo {
  const nivel = Math.floor(xp / XP_POR_NIVEL) + 1;
  const xpEnNivel = xp % XP_POR_NIVEL;
  return {
    nivel,
    xpEnNivel,
    xpParaSiguiente: XP_POR_NIVEL - xpEnNivel,
    progreso: xpEnNivel / XP_POR_NIVEL,
  };
}

/** Racha: días consecutivos con al menos una misión completada, terminando hoy o ayer. */
export function calcularRacha(missions: Mission[], hoy: string = todayISO()): number {
  const dias = new Set(missions.filter((m) => m.completada).map((m) => m.fecha));
  if (dias.size === 0) return 0;

  const parse = (s: string) => new Date(`${s}T00:00:00`);
  const restarDia = (s: string, n: number) => {
    const d = parse(s);
    d.setDate(d.getDate() - n);
    return todayISO(d);
  };

  // La racha cuenta desde hoy; si hoy no hay misión pero ayer sí, arranca en ayer.
  let cursor = dias.has(hoy) ? hoy : restarDia(hoy, 1);
  if (!dias.has(cursor)) return 0;

  let racha = 0;
  while (dias.has(cursor)) {
    racha += 1;
    cursor = restarDia(cursor, 1);
  }
  return racha;
}

export const BADGES: Badge[] = [
  { id: 'primera', nombre: 'Primer paso', emoji: '🌱', descripcion: 'Completa tu primera misión' },
  { id: 'racha3', nombre: 'En racha', emoji: '🔥', descripcion: 'Mantén una racha de 3 días' },
  { id: 'nivel5', nombre: 'Aventurero', emoji: '⭐', descripcion: 'Alcanza el nivel 5' },
  { id: 'diez', nombre: 'Constante', emoji: '🏅', descripcion: 'Completa 10 misiones' },
  { id: 'reto', nombre: 'Retador', emoji: '🎯', descripcion: 'Cumple un reto del día' },
];

export interface Stats {
  xp: number;
  nivel: NivelInfo;
  racha: number;
  completadas: number;
  totales: number;
}

export function calcularStats(missions: Mission[], challenge: Challenge | null): Stats {
  const xp = totalXP(missions, challenge);
  return {
    xp,
    nivel: nivelDesdeXP(xp),
    racha: calcularRacha(missions),
    completadas: missions.filter((m) => m.completada).length,
    totales: missions.length,
  };
}

export function badgesDesbloqueadas(
  missions: Mission[],
  challenge: Challenge | null,
): Set<string> {
  const stats = calcularStats(missions, challenge);
  const set = new Set<string>();
  if (stats.completadas >= 1) set.add('primera');
  if (stats.racha >= 3) set.add('racha3');
  if (stats.nivel.nivel >= 5) set.add('nivel5');
  if (stats.completadas >= 10) set.add('diez');
  if (retoCumplido(missions, challenge)) set.add('reto');
  return set;
}
