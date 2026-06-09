import { useQuery } from '@tanstack/react-query';
import { fetchAvailableCountries } from '../../api/client';
import { useAppStore } from '../../store/useAppStore';

export const DropdownFilters = () => {
  const { selectedCountryCode, selectedYear, setSelectedCountryCode, setSelectedYear } = useAppStore();
  
  const { data: countries, isLoading } = useQuery({
    queryKey: ['countries'],
    queryFn: fetchAvailableCountries,
  });

  const years = Array.from({ length: 11 }, (_, i) => new Date().getFullYear() - 5 + i);

  return (
    <div className="card-surface p-6 w-full flex flex-col gap-4">
      <h3 className="text-[14px] font-medium text-slate">필터 설정</h3>
      <div className="flex gap-4">
        <select 
          className="flex-1 bg-fog rounded-inputs p-3 text-carbon text-[14px] border border-transparent focus-within:border-carbon outline-none cursor-pointer appearance-none"
          value={selectedCountryCode}
          onChange={(e) => setSelectedCountryCode(e.target.value)}
          disabled={isLoading}
        >
          {isLoading ? (
            <option>국가 로딩중...</option>
          ) : (
            countries?.map((c) => (
              <option key={c.countryCode} value={c.countryCode}>
                {c.name} ({c.countryCode})
              </option>
            ))
          )}
        </select>
        
        <select 
          className="w-24 bg-fog rounded-inputs p-3 text-carbon text-[14px] border border-transparent focus-within:border-carbon outline-none cursor-pointer appearance-none text-center"
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
        >
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </div>
    </div>
  );
};
