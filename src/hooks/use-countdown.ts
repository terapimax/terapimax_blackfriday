import { useSyncExternalStore } from "react";

/*
 * Relógio único compartilhado por todos os contadores da página:
 * um só setInterval, e todos os números trocam no mesmo instante.
 * No servidor (SSR) o snapshot é 0 → o componente mostra "--" até hidratar,
 * evitando divergência de horário entre servidor e navegador.
 */
let now = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getSnapshot = () => now;
const getServerSnapshot = () => 0;

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

/** Retorna `null` enquanto a página ainda não hidratou. */
export function useCountdown(deadline: number): Countdown | null {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!current) return null;
  const diff = Math.max(0, deadline - current);
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    expired: diff <= 0,
  };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
