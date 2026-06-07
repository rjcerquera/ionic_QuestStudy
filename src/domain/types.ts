export type Dificultad = 'facil' | 'media' | 'dificil';

export interface Mission {
  id: string;
  titulo: string;
  descripcion: string;
  /** Fecha programada en formato ISO 'YYYY-MM-DD'. */
  fecha: string;
  /** Duración estimada en minutos. */
  duracionMin: number;
  dificultad: Dificultad;
  /** Hora programada 'HH:mm'. */
  horaProgramada: string;
  completada: boolean;
  /** Hora real de ejecución 'HH:mm' cuando se completa. */
  horaEjecucion?: string;
  emoji: string;
}

export interface Challenge {
  activo: boolean;
  /** Cantidad de misiones a completar en el día. */
  metaMisiones: number;
  /** Hora límite 'HH:mm'. */
  horaLimite: string;
  /** Bonificación XP al cumplir el reto. */
  bonusXP: number;
  /** Fecha del reto 'YYYY-MM-DD'. */
  fecha: string;
}

export interface GameState {
  missions: Mission[];
  challenge: Challenge | null;
}

export interface Badge {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
}
