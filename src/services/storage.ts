import { Preferences } from '@capacitor/preferences';
import type { GameState } from '../domain/types';

const KEY = 'queststudy.state.v1';

export async function cargarEstado(): Promise<GameState | null> {
  try {
    const { value } = await Preferences.get({ key: KEY });
    if (!value) return null;
    return JSON.parse(value) as GameState;
  } catch {
    return null;
  }
}

export async function guardarEstado(state: GameState): Promise<void> {
  try {
    await Preferences.set({ key: KEY, value: JSON.stringify(state) });
  } catch {
    /* almacenamiento no disponible; se mantiene el estado en memoria */
  }
}

export async function limpiarEstado(): Promise<void> {
  try {
    await Preferences.remove({ key: KEY });
  } catch {
    /* sin acción */
  }
}
