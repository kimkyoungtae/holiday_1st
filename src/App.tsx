import { motion } from 'framer-motion'
import { DropdownFilters } from './components/common/DropdownFilters'
import { SummaryCards } from './components/dashboard/SummaryCards'
import { HolidayList } from './components/dashboard/HolidayList'
import { LongWeekendList } from './components/dashboard/LongWeekendList'

function App() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-[80px]">
      <header className="flex justify-between items-center mb-[80px]">
        <div className="flex items-center gap-2">
          <h1 className="text-[28px] font-display text-carbon m-0 leading-none">
            ventriloc <span className="text-signalOrange">.</span>
          </h1>
        </div>
        <nav className="nav-capsule hidden md:flex">
          <a href="#" className="px-[13px] py-1 text-[14px] font-medium text-carbon hover:bg-fog rounded-full transition-colors">Global Planner</a>
          <a href="#" className="px-[13px] py-1 text-[14px] font-medium text-slate hover:text-carbon hover:bg-fog rounded-full transition-colors">Dashboard</a>
          <div className="w-[1px] h-4 bg-slate/30 mx-1"></div>
          <button className="btn-primary py-[6px] px-[16px] text-[13px]">Contact us</button>
        </nav>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column - Hero */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[66px] leading-[0.91] tracking-[-1.32px] font-display text-carbon"
          >
            Global<br />Holiday<br />Planner
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[16px] leading-[1.38] text-graphite mt-4 max-w-[400px]"
          >
            전 세계 공휴일을 빠르고 직관적으로 조회하세요. 글로벌 비즈니스 일정과 황금연휴를 가장 효율적으로 관리할 수 있습니다.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 mt-8"
          >
            <DropdownFilters />
          </motion.div>
        </div>

        {/* Right Column - Dashboard Cards */}
        <div className="lg:col-span-7 relative flex flex-col gap-8">
          <SummaryCards />
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <HolidayList />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <LongWeekendList />
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default App
