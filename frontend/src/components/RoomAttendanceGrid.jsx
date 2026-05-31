import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const CheckIcon = Icons['Check'] || Icons['HelpCircle'];
const XIcon = Icons['X'] || Icons['HelpCircle'];
const UsersIcon = Icons['Users'] || Icons['HelpCircle'];
const ChevronDownIcon = Icons['ChevronDown'] || Icons['HelpCircle'];
const ChevronUpIcon = Icons['ChevronUp'] || Icons['HelpCircle'];
const CheckSquareIcon = Icons['CheckSquare'] || Icons['HelpCircle'];
const XSquareIcon = Icons['XSquare'] || Icons['HelpCircle'];
const UserIcon = Icons['User'] || Icons['HelpCircle'];

const STATIC_ROOMS = Array.from({ length: 62 }, (_, i) => ({
  id: i + 1,
  number: `${i + 1}`.padStart(2, '0'),
}));

const DEPARTMENTS = ['CSE', 'ECE', 'MECH', 'CIVIL', 'MBA', 'EEE', 'IT'];
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

const NAMES = [
  'Arjun Sharma', 'Priya Patel', 'Rohan Mehta', 'Anjali Singh', 'Vikram Nair',
  'Deepika Rao', 'Karthik Reddy', 'Sneha Iyer', 'Aditya Kumar', 'Pooja Gupta',
  'Rahul Verma', 'Meera Nair', 'Suresh Babu', 'Divya Menon', 'Ashwin Rajan',
  'Lavanya Das', 'Nikhil Joshi', 'Kavitha Srinivasan', 'Mohan Pillai', 'Swati Mishra',
];

function generateStudents() {
  const students = {};
  for (let room = 1; room <= 62; room++) {
    const count = 2 + (room % 3);
    students[room] = Array.from({ length: count }, (_, i) => ({
      id: `${room}-${i}`,
      name: NAMES[(room * 3 + i) % NAMES.length],
      year: YEARS[(room + i) % YEARS.length],
      department: DEPARTMENTS[(room * 2 + i) % DEPARTMENTS.length],
    }));
  }
  return students;
}

function generateAttendance(studentsByRoom) {
  const att = {};
  Object.keys(studentsByRoom).forEach((roomId) => {
    studentsByRoom[roomId]?.forEach((s) => {
      att[s.id] = Math.random() > 0.3 ? 'present' : 'absent';
    });
  });
  return att;
}

const INITIAL_STUDENTS = generateStudents();
const INITIAL_ATTENDANCE = generateAttendance(INITIAL_STUDENTS);

function StatusChip({ status }) {
  if (status === 'present') {
    return (
      <span
        data-imagine-id="room-attendance-grid-chip-present"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200"
      >
        <CheckIcon size={10} />
        Present
      </span>
    );
  }
  return (
    <span
      data-imagine-id="room-attendance-grid-chip-absent"
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200"
    >
      <XIcon size={10} />
      Absent
    </span>
  );
}

function AttendanceToggle({ studentId, status, onToggle, disabled }) {
  const isPresent = status === 'present';
  return (
    <button
      aria-label={isPresent ? 'Mark absent' : 'Mark present'}
      disabled={disabled}
      onClick={() => onToggle(studentId)}
      className={`relative inline-flex items-center w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 ${
        isPresent ? 'bg-green-500' : 'bg-red-400'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`inline-block w-4 h-4 rounded-full bg-white shadow-md ${
          isPresent ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

function StudentRow({ student, status, onToggle, roomId, index }) {
  const isPresent = status === 'present';
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04, ease: 'easeOut' }}
      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg transition-colors duration-150 ${
        isPresent ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
          <UserIcon size={13} className="text-blue-600" />
        </div>
        <div className="min-w-0">
          <p
            data-imagine-id={`room-attendance-grid-student-${student?.id}-name`}
            className="text-xs font-semibold text-gray-800 truncate leading-tight"
          >
            {student?.name}
          </p>
          <p
            data-imagine-id={`room-attendance-grid-student-${student?.id}-meta`}
            className="text-xs text-gray-400 leading-tight truncate"
          >
            {student?.year} · {student?.department}
          </p>
        </div>
      </div>
      <AttendanceToggle
        studentId={student?.id}
        status={status}
        onToggle={onToggle}
        disabled={false}
      />
    </motion.div>
  );
}

function RoomCard({ room, students, attendance, onToggle, onBulkMark }) {
  const [collapsed, setCollapsed] = useState(false);
  const [loading, setLoading] = useState(false);

  const roomStudents = students?.[room.id] || [];
  const presentCount = roomStudents.filter((s) => attendance?.[s.id] === 'present').length;
  const totalCount = roomStudents.length;
  const allPresent = presentCount === totalCount && totalCount > 0;
  const allAbsent = presentCount === 0 && totalCount > 0;

  async function handleBulkMark(status) {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    onBulkMark(room.id, status);
    setLoading(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col"
    >
      <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            data-imagine-id={`room-attendance-grid-room-${room.id}-number`}
            className="text-sm font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100"
          >
            Room {room.number}
          </span>
          <span
            data-imagine-id={`room-attendance-grid-room-${room.id}-count`}
            className="flex items-center gap-1 text-xs text-gray-500"
          >
            <UsersIcon size={11} />
            {presentCount}/{totalCount}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Mark all present"
            disabled={loading || allPresent}
            onClick={() => handleBulkMark('present')}
            title="Mark all present"
            className="p-1 rounded-md text-green-600 hover:bg-green-50 disabled:opacity-30 transition-colors"
          >
            <CheckSquareIcon size={14} />
          </button>
          <button
            aria-label="Mark all absent"
            disabled={loading || allAbsent}
            onClick={() => handleBulkMark('absent')}
            title="Mark all absent"
            className="p-1 rounded-md text-red-500 hover:bg-red-50 disabled:opacity-30 transition-colors"
          >
            <XSquareIcon size={14} />
          </button>
          <button
            aria-label={collapsed ? 'Expand room' : 'Collapse room'}
            onClick={() => setCollapsed((p) => !p)}
            className="p-1 rounded-md text-gray-400 hover:bg-gray-100 transition-colors"
          >
            {collapsed ? <ChevronDownIcon size={14} /> : <ChevronUpIcon size={14} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="p-2 flex flex-col gap-1.5">
              {roomStudents.length === 0 ? (
                <p
                  data-imagine-id={`room-attendance-grid-room-${room.id}-empty`}
                  className="text-xs text-gray-400 text-center py-4"
                >
                  No students assigned
                </p>
              ) : (
                roomStudents.map((student, idx) => (
                  <StudentRow
                    key={student?.id}
                    student={student}
                    status={attendance?.[student?.id] || 'absent'}
                    onToggle={onToggle}
                    roomId={room.id}
                    index={idx}
                  />
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-3 py-1.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div className="h-1.5 flex-1 rounded-full bg-gray-200 overflow-hidden">
          <motion.div
            animate={{ width: totalCount > 0 ? `${(presentCount / totalCount) * 100}%` : '0%' }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="h-full rounded-full bg-green-500"
          />
        </div>
        <span
          data-imagine-id={`room-attendance-grid-room-${room.id}-pct`}
          className="ml-2 text-xs font-semibold text-gray-500"
        >
          {totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0}%
        </span>
      </div>
    </motion.div>
  );
}

export default function RoomAttendanceGrid({ rooms: roomsProp, students: studentsProp, attendance_today: attendanceProp }) {
  const rooms = roomsProp || STATIC_ROOMS;
  const initialStudents = studentsProp || INITIAL_STUDENTS;
  const initialAttendance = attendanceProp || INITIAL_ATTENDANCE;

  const [attendance, setAttendance] = useState(initialAttendance);
  const [search, setSearch] = useState('');

  const SearchIcon = Icons['Search'] || Icons['HelpCircle'];

  function handleToggle(studentId) {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev?.[studentId] === 'present' ? 'absent' : 'present',
    }));
  }

  function handleBulkMark(roomId, status) {
    const roomStudents = initialStudents?.[roomId] || [];
    setAttendance((prev) => {
      const updated = { ...prev };
      roomStudents.forEach((s) => {
        updated[s.id] = status;
      });
      return updated;
    });
  }

  const totalPresent = useMemo(() => {
    return Object.values(attendance).filter((v) => v === 'present').length;
  }, [attendance]);

  const totalStudents = useMemo(() => {
    return Object.values(initialStudents).reduce((sum, arr) => sum + (arr?.length || 0), 0);
  }, [initialStudents]);

  const filteredRooms = useMemo(() => {
    if (!search.trim()) return rooms;
    const q = search.toLowerCase();
    return rooms.filter((r) => {
      const roomMatch = `room ${r.number}`.includes(q) || `${r.id}`.includes(q);
      const studentMatch = (initialStudents?.[r.id] || []).some(
        (s) => s?.name?.toLowerCase().includes(q) || s?.department?.toLowerCase().includes(q)
      );
      return roomMatch || studentMatch;
    });
  }, [rooms, search, initialStudents]);

  return (
    <section className="py-8 px-4 min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-gray-100">
      <div className="max-w-screen-xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2
              data-imagine-id="room-attendance-grid-heading"
              className="text-2xl font-bold text-gray-900 tracking-tight font-inter"
            >
              Room Attendance
            </h2>
            <p
              data-imagine-id="room-attendance-grid-subheading"
              className="text-sm text-gray-500 mt-0.5"
            >
              {rooms.length} rooms · {totalPresent}/{totalStudents} students present today
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <SearchIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                aria-label="Search rooms or students"
                placeholder="Search room or student…"
                value={search}
                onChange={(e) => setSearch(e.currentTarget.value)}
                className="pl-8 pr-4 py-2 text-sm rounded-lg border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-56 transition"
              />
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
              <span
                data-imagine-id="room-attendance-grid-summary-present"
                className="text-xs font-semibold text-gray-700"
              >
                {totalPresent} Present
              </span>
              <span className="w-px h-4 bg-gray-200 mx-1" />
              <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
              <span
                data-imagine-id="room-attendance-grid-summary-absent"
                className="text-xs font-semibold text-gray-700"
              >
                {totalStudents - totalPresent} Absent
              </span>
            </div>
          </div>
        </div>

        {filteredRooms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <UsersIcon size={40} className="text-gray-300 mb-4" />
            <p
              data-imagine-id="room-attendance-grid-no-results"
              className="text-gray-400 text-sm"
            >
              No rooms match your search.
            </p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-8 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.03 } },
            }}
          >
            {filteredRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                students={initialStudents}
                attendance={attendance}
                onToggle={handleToggle}
                onBulkMark={handleBulkMark}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}