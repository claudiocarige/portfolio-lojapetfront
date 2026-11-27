import { inject, Injectable, InjectionToken } from '@angular/core';

export interface IStorageService {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  getJson<T>(key: string, fallback: T): T;
  setJson<T>(key: string, value: T): void;
}

export const STORAGE = new InjectionToken<IStorageService>('STORAGE', {
  providedIn: 'root',
  factory: () => inject(StorageService)
});

@Injectable({
  providedIn: 'root'
})
export class StorageService implements IStorageService {

  getItem(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  setItem(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignorado com seguranca
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignorado com seguranca
    }
  }

  getJson<T>(key: string, fallback: T): T {
    try {
      const raw = this.getItem(key);
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  setJson<T>(key: string, value: T): void {
    try {
      this.setItem(key, JSON.stringify(value));
    } catch {
      // Ignorado com seguranca
    }
  }
}
