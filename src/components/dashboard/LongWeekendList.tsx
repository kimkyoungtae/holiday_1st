import { useQuery } from '@tanstack/react-query';
import { fetchLongWeekend } from '../../api/client';
import { useAppStore } from '../../store/useAppStore';

export const LongWeekendList = () => {
  const { selectedCountryCode, selectedYear } = useAppStore();

  const { data: longWeekends, isLoading, isError } = useQuery({
    queryKey: ['longWeekends', selectedYear, selectedCountryCode],
    queryFn: () => fetchLongWeekend(selectedYear, selectedCountryCode),
  });

  if (isLoading) {
    return (
      <div className="card-surface h-[300px] flex flex-col gap-4">
        <div className="w-[150px] h-4 bg-fog rounded animate-pulse" />
        <div className="flex gap-4 mt-4">
          <div className="w-1/2 h-24 bg-fog rounded animate-pulse" />
          <div className="w-1/2 h-24 bg-fog rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (isError || !longWeekends || longWeekends.length === 0) {
    return (
      <div className="card-surface p-10 flex items-center justify-center">
        <p className="text-slate">조회된 황금연휴(Long Weekend)가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-[18px] font-display tracking-tight text-carbon px-2">황금연휴 추천</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {longWeekends.map((lw, idx) => (
          <div key={idx} className="card-surface p-6 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform cursor-default">
            {lw.needBridgeDay && (
              <div className="absolute top-0 right-0 bg-signalOrange text-white text-[11px] font-medium px-2 py-1 rounded-bl-lg">
                징검다리 휴일
              </div>
            )}
            <div className="text-[32px] font-display text-carbon leading-none mb-2">
              {lw.dayCount}일
            </div>
            <div className="text-[14px] text-graphite mb-4">
              연속으로 쉴 수 있어요
            </div>
            
            <div className="mt-auto bg-fog rounded p-3 text-[13px] text-carbon border border-chalk">
              <span className="font-medium">일정:</span> {lw.startDate} ~ {lw.endDate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
