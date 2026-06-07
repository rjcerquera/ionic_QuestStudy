import type { GameState, Mission } from './types';
import { todayISO } from './gamification';

/** Devuelve las 7 fechas de la semana actual (lunes a domingo) en ISO. */
export function semanaActual(base: Date = new Date()): string[] {
  const d = new Date(base);
  const dow = (d.getDay() + 6) % 7; // 0 = lunes
  d.setDate(d.getDate() - dow);
  const dias: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    dias.push(todayISO(x));
  }
  return dias;
}

export const NOMBRES_DIA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

function id(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function estadoInicial(): GameState {
  const semana = semanaActual();
  const hoy = todayISO();
  const idxHoy = Math.max(0, semana.indexOf(hoy));

  const missions: Mission[] = [
    {
      id: id(),
      titulo: 'Leer capítulo de Cálculo',
      descripcion: 'Repasar límites y continuidad',
      fecha: semana[Math.max(0, idxHoy - 2)],
      duracionMin: 45,
      dificultad: 'media',
      horaProgramada: '08:00',
      completada: true,
      horaEjecucion: '08:20',
      emoji: '📘',
    },
    {
      id: id(),
      titulo: 'Práctica de inglés',
      descripcion: '20 minutos de listening',
      fecha: semana[Math.max(0, idxHoy - 1)],
      duracionMin: 20,
      dificultad: 'facil',
      horaProgramada: '19:00',
      completada: true,
      horaEjecucion: '19:10',
      emoji: '🎧',
    },
    {
      id: id(),
      titulo: 'Avanzar proyecto móvil',
      descripcion: 'Maquetar pantalla de inicio',
      fecha: hoy,
      duracionMin: 60,
      dificultad: 'dificil',
      horaProgramada: '09:30',
      completada: true,
      horaEjecucion: '09:30',
      emoji: '💻',
    },
    {
      id: id(),
      titulo: 'Ejercicio físico',
      descripcion: 'Rutina de 30 minutos',
      fecha: hoy,
      duracionMin: 30,
      dificultad: 'media',
      horaProgramada: '16:00',
      completada: false,
      emoji: '🏃',
    },
    {
      id: id(),
      titulo: 'Organizar apuntes',
      descripcion: 'Resumen de la semana',
      fecha: hoy,
      duracionMin: 25,
      dificultad: 'facil',
      horaProgramada: '20:00',
      completada: false,
      emoji: '🗂️',
    },
  ];

  return {
    missions,
    challenge: {
      activo: true,
      metaMisiones: 2,
      horaLimite: '21:00',
      bonusXP: 50,
      fecha: hoy,
    },
  };
}
