import axios from 'axios';

const BASE_URL = 'https://date.nager.at/api/v3';

export const apiClient = axios.create({
  baseURL: BASE_URL,
});

// Types
export interface Country {
  countryCode: string;
  name: string;
}

export interface PublicHoliday {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
  fixed: boolean;
  global: boolean;
  counties: string[] | null;
  launchYear: number | null;
  types: string[];
}

export interface LongWeekend {
  startDate: string;
  endDate: string;
  dayCount: number;
  needBridgeDay: boolean;
}

// API Functions
export const fetchAvailableCountries = async (): Promise<Country[]> => {
  const { data } = await apiClient.get<Country[]>('/AvailableCountries');
  return data;
};

export const fetchPublicHolidays = async (year: number, countryCode: string): Promise<PublicHoliday[]> => {
  const { data } = await apiClient.get<PublicHoliday[]>(`/PublicHolidays/${year}/${countryCode}`);
  return data;
};

export const fetchLongWeekend = async (year: number, countryCode: string): Promise<LongWeekend[]> => {
  const { data } = await apiClient.get<LongWeekend[]>(`/LongWeekend/${year}/${countryCode}`);
  return data;
};

export const checkIsTodayPublicHoliday = async (countryCode: string): Promise<boolean> => {
  try {
    const response = await apiClient.get(`/IsTodayPublicHoliday/${countryCode}`, {
      validateStatus: (status) => status === 200 || status === 204
    });
    return response.status === 200; // 200 means today is a public holiday, 204 means no
  } catch (error) {
    return false;
  }
};

export const fetchNextPublicHolidays = async (countryCode: string): Promise<PublicHoliday[]> => {
  const { data } = await apiClient.get<PublicHoliday[]>(`/NextPublicHolidays/${countryCode}`);
  return data;
};
