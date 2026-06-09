import { useQuery } from '@tanstack/react-query';
import { checkIsTodayPublicHoliday, fetchNextPublicHolidays, fetchPublicHolidays } from '../../api/client';
import { useAppStore } from '../../store/useAppStore';
import { motion } from 'framer-motion';

export const SummaryCards = () => {
  const { selectedCountryCode, selectedYear } = useAppStore();

  const { data: isTodayHoliday, isLoading: isLoadingToday } = useQuery({
    queryKey: ['todayHoliday', selectedCountryCode],
    queryFn: () => checkIsTodayPublicHoliday(selectedCountryCode),
  });

  const { data: nextHolidays, isLoading: isLoadingNext } = useQuery({
    queryKey: ['nextHolidays', selectedCountryCode],
    queryFn: () => fetchNextPublicHolidays(selectedCountryCode),
  });

  const { data: holidays, isLoading: isLoadingHolidays } = useQuery({
    queryKey: ['holidays', selectedYear, selectedCountryCode],
    queryFn: () => fetchPublicHolidays(selectedYear, selectedCountryCode),
  });

  const nextHoliday = nextHolidays?.[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="card-surface"
      >
        <h3 className="text-[14px] font-medium text-slate mb-2">오늘 공휴일 여부</h3>
        <div className="text-[40px] font-display tracking-[-0.8px] text-carbon">
          {isLoadingToday ? '...' : (isTodayHoliday ? <span className="text-signalOrange">네, 휴일입니다</span> : '아닙니다')}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="card-surface"
      >
        <h3 className="text-[14px] font-medium text-slate mb-2">다음 공휴일</h3>
        <div className="text-[32px] font-display tracking-[-0.8px] text-carbon leading-tight truncate" title={nextHoliday?.localName}>
          {isLoadingNext ? '...' : (nextHoliday ? nextHoliday.localName : '--')}
        </div>
        {nextHoliday && <div className="text-[14px] text-graphite mt-1">{nextHoliday.date}</div>}
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="card-surface md:col-span-2 flex justify-between items-center"
      >
        <div>
          <h3 className="text-[14px] font-medium text-slate mb-2">{selectedYear}년 총 공휴일 수</h3>
          <div className="text-[40px] font-display tracking-[-0.8px] text-carbon">
            {isLoadingHolidays ? '...' : <>{holidays?.length || 0}<span className="text-[16px] text-graphite font-sans ml-2 tracking-normal">일</span></>}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
