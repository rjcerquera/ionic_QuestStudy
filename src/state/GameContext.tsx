import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Challenge, GameState, Mission } from '../domain/types';
import {
  badgesDesbloqueadas,
  calcularStats,
  horaActual,
  progresoReto,
  retoCumplido,
  Stats,
  xpDeMision,
} from '../domain/gamification';
import { estadoInicial } from '../domain/seed';
import { cargarEstado, guardarEstado } from '../services/storage';

export type NuevaMisionInput = Omit<Mission, 'id' | 'completada' | 'horaEjecucion'>;

interface GameContextValue {
  cargando: boolean;
  missions: Mission[];
  challenge: Challenge | null;
  stats: Stats;
  badges: Set<string>;
  retoProgreso: number;
  retoCumplido: boolean;
  agregarMision: (input: NuevaMisionInput) => Mission;
  actualizarMision: (id: string, cambios: Partial<NuevaMisionInput>) => void;
  eliminarMision: (id: string) => void;
  /** Marca como completada y devuelve el XP otorgado (0 si ya estaba). */
  completarMision: (id: string) => number;
  guardarReto: (reto: Challenge) => void;
  desactivarReto: () => void;
  misionPorId: (id: string) => Mission | undefined;
}

const GameContext = createContext<GameContextValue | undefined>(undefined);

function nuevoId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>({ missions: [], challenge: null });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    (async () => {
      const guardado = await cargarEstado();
      if (!activo) return;
      setState(guardado ?? estadoInicial());
      setCargando(false);
    })();
    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    if (!cargando) void guardarEstado(state);
  }, [state, cargando]);

  const agregarMision = useCallback((input: NuevaMisionInput): Mission => {
    const mision: Mission = { ...input, id: nuevoId(), completada: false };
    setState((s) => ({ ...s, missions: [...s.missions, mision] }));
    return mision;
  }, []);

  const actualizarMision = useCallback((id: string, cambios: Partial<NuevaMisionInput>) => {
    setState((s) => ({
      ...s,
      missions: s.missions.map((m) => (m.id === id ? { ...m, ...cambios } : m)),
    }));
  }, []);

  const eliminarMision = useCallback((id: string) => {
    setState((s) => ({ ...s, missions: s.missions.filter((m) => m.id !== id) }));
  }, []);

  const completarMision = useCallback((id: string): number => {
    let xp = 0;
    setState((s) => ({
      ...s,
      missions: s.missions.map((m) => {
        if (m.id === id && !m.completada) {
          xp = xpDeMision(m);
          return { ...m, completada: true, horaEjecucion: horaActual() };
        }
        return m;
      }),
    }));
    return xp;
  }, []);

  const guardarReto = useCallback((reto: Challenge) => {
    setState((s) => ({ ...s, challenge: reto }));
  }, []);

  const desactivarReto = useCallback(() => {
    setState((s) => ({
      ...s,
      challenge: s.challenge ? { ...s.challenge, activo: false } : null,
    }));
  }, []);

  const misionPorId = useCallback(
    (id: string) => state.missions.find((m) => m.id === id),
    [state.missions],
  );

  const value = useMemo<GameContextValue>(() => {
    const stats = calcularStats(state.missions, state.challenge);
    return {
      cargando,
      missions: state.missions,
      challenge: state.challenge,
      stats,
      badges: badgesDesbloqueadas(state.missions, state.challenge),
      retoProgreso: progresoReto(state.missions, state.challenge),
      retoCumplido: retoCumplido(state.missions, state.challenge),
      agregarMision,
      actualizarMision,
      eliminarMision,
      completarMision,
      guardarReto,
      desactivarReto,
      misionPorId,
    };
  }, [
    state,
    cargando,
    agregarMision,
    actualizarMision,
    eliminarMision,
    completarMision,
    guardarReto,
    desactivarReto,
    misionPorId,
  ]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame debe usarse dentro de GameProvider');
  return ctx;
}

/** Hooks de conveniencia según el diseño del proyecto. */
export function useMissions() {
  const { missions, agregarMision, actualizarMision, eliminarMision, completarMision, misionPorId } =
    useGame();
  return { missions, agregarMision, actualizarMision, eliminarMision, completarMision, misionPorId };
}

export function useGamification() {
  const { stats, badges } = useGame();
  return { stats, badges };
}

export function useChallenge() {
  const { challenge, retoProgreso, retoCumplido, guardarReto, desactivarReto } = useGame();
  return { challenge, retoProgreso, retoCumplido, guardarReto, desactivarReto };
}
