import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
const UsersIcon = Icons['Users'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle2'] || Icons['HelpCircle'];
const XCircleIcon = Icons['XCircle'] || Icons['HelpCircle'];
const DatabaseIcon = Icons['Database'] || Icons['HelpCircle'];

function AttendanceSummaryStrip({
  today,
  total_students,
  present_count,
  absent_count,
  last_backup_date,
}) {
  const stats = [
    {
      id: 'total',
      label: 'Total Students',
      value: total_students ?? 0,
      Icon: UsersIcon,
      chipBg: 'bg-blue-50',
      chipText: 'text-blue-700',
      iconColor: 'text-blue-500',
      borderColor: 'border-blue-100',
    },
    {
      id: 'present',
      label: 'Present',
      value: present_count ?? 0,
      Icon: CheckCircleIcon,
      chipBg: 'bg-green-50',
      chipText: 'text-green-700',
      iconColor: 'text-green-500',
      borderColor: 'border-green-100',
    },
    {
      id: 'absent',
      label: 'Absent',
      value: absent_count ?? 0,
      Icon: XCircleIcon,
      chipBg: 'bg-amber-50',
      chipText: 'text-amber-700',
      iconColor: 'text-amber-500',
      borderColor: 'border-amber-100',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: 'easeOut',
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200"
      aria-label="Daily attendance summary"
    >
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-3 md:py-4">
        <div className="flex flex-wrap items-center gap-3 md:gap-6">

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 min-w-fit"
          >
            <CalendarIcon size={15} className="text-slate-400 shrink-0" />
            <span
              data-imagine-id="attendancesummarystrip-date"
              className="text-xs font-medium text-slate-500 tracking-wide uppercase"
            >
              {today ?? '—'}
            </span>
          </motion.div>

          <div className="hidden md:block w-px h-5 bg-slate-200" />

          <div className="flex items-center gap-3 flex-wrap">
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                variants={itemVariants}
                whileHover={{ scale: 1.04 }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                  stat.chipBg
                } ${stat.borderColor} shadow-sm cursor-default`}
              >
                <stat.Icon size={13} className={`${stat.iconColor} shrink-0`} />
                <span
                  data-imagine-id={`attendancesummarystrip-${stat.id}-label`}
                  className={`text-xs font-medium ${stat.chipText} leading-none`}
                >
                  {stat.label}
                </span>
                <span
                  data-imagine-id={`attendancesummarystrip-${stat.id}-value`}
                  className={`text-xs font-bold ${stat.chipText} leading-none`}
                >
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="hidden md:block flex-1" />

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 ml-auto md:ml-0"
          >
            <DatabaseIcon size={13} className="text-slate-400 shrink-0" />
            <span
              data-imagine-id="attendancesummarystrip-backup-label"
              className="text-xs text-slate-400 font-medium"
            >
              Last backup
            </span>
            <span
              data-imagine-id="attendancesummarystrip-backup-date"
              className="text-xs font-semibold text-slate-600"
            >
              {last_backup_date ?? 'Never'}
            </span>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}

export default AttendanceSummaryStrip;
