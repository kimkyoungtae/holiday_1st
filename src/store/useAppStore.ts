import { create } from 'zustand';

interface AppState {
  selectedCountryCode: string;
  selectedYear: number;
  setSelectedCountryCode: (code: string) => void;
  setSelectedYear: (year: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedCountryCode: 'KR', // 기본값 한국
  selectedYear: new Date().getFullYear(),
  setSelectedCountryCode: (code) => set({ selectedCountryCode: code }),
  setSelectedYear: (year) => set({ selectedYear: year }),
}));
