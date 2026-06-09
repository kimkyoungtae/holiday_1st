import { useQuery } from '@tanstack/react-query';
import { fetchPublicHolidays } from '../../api/client';
import { useAppStore } from '../../store/useAppStore';

export const HolidayList = () => {
  const { selectedCountryCode, selectedYear } = useAppStore();

  const { data: holidays, isLoading, isError } = useQuery({
    queryKey: ['holidays', selectedYear, selectedCountryCode],
    queryFn: () => fetchPublicHolidays(selectedYear, selectedCountryCode),
  });

  if (isLoading) {
    return (
      <div className="card-surface h-[400px] flex flex-col gap-4">
        <div className="w-[100px] h-4 bg-fog rounded animate-pulse" />
        <div className="w-full h-12 bg-fog rounded animate-pulse mt-4" />
        <div className="w-full h-12 bg-fog rounded animate-pulse" />
        <div className="w-full h-12 bg-fog rounded animate-pulse" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card-surface p-10 flex items-center justify-center">
        <p className="text-graphite">공휴일 데이터를 불러오는 중 오류가 발생했습니다.</p>
      </div>
    );
  }

  if (!holidays || holidays.length === 0) {
    return (
      <div className="card-surface p-10 flex items-center justify-center">
        <p className="text-slate">해당 연도의 공휴일 데이터가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="card-surface p-0 overflow-hidden">
      <div className="p-6 border-b border-chalk">
        <h3 className="text-[16px] font-medium text-carbon">전체 공휴일 리스트</h3>
      </div>
      <div className="max-h-[500px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-fog border-b border-chalk">
              <th className="px-6 py-3 text-[12px] font-medium text-slate uppercase">Date</th>
              <th className="px-6 py-3 text-[12px] font-medium text-slate uppercase">Holiday Name</th>
              <th className="px-6 py-3 text-[12px] font-medium text-slate uppercase">Type</th>
            </tr>
          </thead>
          <tbody>
            {holidays.map((holiday, idx) => (
              <tr key={`${holiday.date}-${idx}`} className="border-b border-chalk hover:bg-fog/50 transition-colors group">
                <td className="px-6 py-4 text-[14px] text-graphite whitespace-nowrap">{holiday.date}</td>
                <td className="px-6 py-4 text-[14px] text-carbon font-medium">
                  {holiday.localName}
                  {holiday.localName !== holiday.name && (
                    <span className="block text-[12px] text-slate font-normal mt-0.5">{holiday.name}</span>
                  )}
                </td>
                <td className="px-6 py-4 text-[14px] text-graphite">
                  {holiday.types.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
