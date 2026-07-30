import React, { useState, useMemo } from 'react';
import { UserProfile, Application } from '../types';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Video,
  User,
  Building2,
  ExternalLink,
  Download,
  Share2,
  CheckCircle2,
  AlertCircle,
  Plus,
  RefreshCw,
  Sparkles,
  CalendarCheck,
  Globe,
  Copy,
  Check,
  Filter,
  Layers,
  MapPin,
  X,
  FileText
} from 'lucide-react';

export interface CalendarInterviewEvent {
  id: string;
  company: string;
  companyLogo: string;
  jobTitle: string;
  interviewerName: string;
  interviewerRole: string;
  interviewerAvatar: string;
  dateStr: string; // YYYY-MM-DD
  startTime: string; // HH:mm format e.g. "10:00"
  endTime: string; // HH:mm format e.g. "11:00"
  type: 'Technical System Architecture' | 'Live Coding & Algorithms' | 'Behavioral & Leadership' | 'Hiring Manager Sync' | 'Executive Review';
  durationMinutes: number;
  meetingUrl: string;
  status: 'Confirmed' | 'Pending Reschedule' | 'Completed';
  location: string;
  notes: string;
  syncedProviders: ('google' | 'outlook' | 'apple')[];
}

interface InterviewCalendarViewProps {
  candidate: UserProfile;
  applications?: Application[];
  onNavigateTab?: (tab: string) => void;
}

// Helper to format Date to YYYY-MM-DD
const formatDateToISO = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

// Generate initial mock interview events relative to today's date
const getInitialEvents = (): CalendarInterviewEvent[] => {
  const today = new Date();
  
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const in3Days = new Date(today);
  in3Days.setDate(today.getDate() + 3);

  const in5Days = new Date(today);
  in5Days.setDate(today.getDate() + 5);

  const in8Days = new Date(today);
  in8Days.setDate(today.getDate() + 8);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 2);

  return [
    {
      id: 'event-1',
      company: 'Neural Systems AI',
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Staff AI Systems Architect',
      interviewerName: 'Dr. Marcus Vance',
      interviewerRole: 'VP of AI Engineering',
      interviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      dateStr: formatDateToISO(tomorrow),
      startTime: '10:00',
      endTime: '11:00',
      type: 'Technical System Architecture',
      durationMinutes: 60,
      meetingUrl: 'https://meet.neural.ai/room/arch-review-882',
      status: 'Confirmed',
      location: 'Google Meet Video Call',
      notes: 'Focus on distributed KV cache invalidation, Raft consensus, and p99 inference streaming latency.',
      syncedProviders: ['google', 'apple']
    },
    {
      id: 'event-2',
      company: 'Apex Cyber Intelligence',
      companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Principal Security Engineer',
      interviewerName: 'Elena Rostova',
      interviewerRole: 'Head of Infrastructure Security',
      interviewerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      dateStr: formatDateToISO(in3Days),
      startTime: '14:30',
      endTime: '15:15',
      type: 'Behavioral & Leadership',
      durationMinutes: 45,
      meetingUrl: 'https://meet.google.com/apex-sec-1029',
      status: 'Confirmed',
      location: 'Google Meet Video Call',
      notes: 'Prepare STAR stories on incident response leadership during 2025 OAuth token breach.',
      syncedProviders: ['google', 'outlook']
    },
    {
      id: 'event-3',
      company: 'Quantum Dynamics Labs',
      companyLogo: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Senior React 19 Frontend Lead',
      interviewerName: 'Alex Chen',
      interviewerRole: 'Staff Frontend Architect',
      interviewerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      dateStr: formatDateToISO(in5Days),
      startTime: '11:00',
      endTime: '12:00',
      type: 'Live Coding & Algorithms',
      durationMinutes: 60,
      meetingUrl: 'https://coderpad.io/room/quantum-react-19',
      status: 'Confirmed',
      location: 'CoderPad Live Environment',
      notes: 'Live coding session building high-fps canvas visualizer with Web Workers and React 19 startTransition.',
      syncedProviders: ['google']
    },
    {
      id: 'event-4',
      company: 'HyperScale AI Platform',
      companyLogo: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Distinguished Engineer',
      interviewerName: 'David K. Miller',
      interviewerRole: 'Chief Technology Officer',
      interviewerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      dateStr: formatDateToISO(in8Days),
      startTime: '16:00',
      endTime: '16:45',
      type: 'Executive Review',
      durationMinutes: 45,
      meetingUrl: 'https://zoom.us/j/hyperscale-cto-sync',
      status: 'Confirmed',
      location: 'Zoom Video Conference',
      notes: 'Final executive sync regarding compensation package, stock option grants, and team vision.',
      syncedProviders: ['google', 'outlook', 'apple']
    },
    {
      id: 'event-5',
      company: 'Vanguard Robotics',
      companyLogo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Robotics Software Architect',
      interviewerName: 'Sarah Jenkins',
      interviewerRole: 'Lead Technical Recruiter',
      interviewerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      dateStr: formatDateToISO(yesterday),
      startTime: '09:30',
      endTime: '10:00',
      type: 'Hiring Manager Sync',
      durationMinutes: 30,
      meetingUrl: 'https://meet.google.com/vanguard-recruiter',
      status: 'Completed',
      location: 'Google Meet',
      notes: 'Completed initial screening chat. Passed to technical round.',
      syncedProviders: ['google']
    }
  ];
};

export const InterviewCalendarView: React.FC<InterviewCalendarViewProps> = ({
  candidate,
  applications,
  onNavigateTab
}) => {
  const [viewMode, setViewMode] = useState<'monthly' | 'weekly' | 'agenda'>('monthly');
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarInterviewEvent[]>(getInitialEvents);
  const [selectedEvent, setSelectedEvent] = useState<CalendarInterviewEvent | null>(null);
  const [copiedFeedUrl, setCopiedFeedUrl] = useState(false);
  const [selectedFilterType, setSelectedFilterType] = useState<string>('all');
  const [showSyncSuccessModal, setShowSyncSuccessModal] = useState<string | null>(null);

  // Quick Add Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEventCompany, setNewEventCompany] = useState('');
  const [newEventJobTitle, setNewEventJobTitle] = useState('');
  const [newEventInterviewer, setNewEventInterviewer] = useState('');
  const [newEventDate, setNewEventDate] = useState(formatDateToISO(new Date()));
  const [newEventStartTime, setNewEventStartTime] = useState('11:00');
  const [newEventEndTime, setNewEventEndTime] = useState('12:00');
  const [newEventType, setNewEventType] = useState<CalendarInterviewEvent['type']>('Technical System Architecture');
  const [newEventMeetingUrl, setNewEventMeetingUrl] = useState('https://meet.google.com/scheduled-interview');

  // Navigation handlers
  const handlePrev = () => {
    const newD = new Date(currentDate);
    if (viewMode === 'monthly') {
      newD.setMonth(newD.getMonth() - 1);
    } else if (viewMode === 'weekly') {
      newD.setDate(newD.getDate() - 7);
    } else {
      newD.setDate(newD.getDate() - 1);
    }
    setCurrentDate(newD);
  };

  const handleNext = () => {
    const newD = new Date(currentDate);
    if (viewMode === 'monthly') {
      newD.setMonth(newD.getMonth() + 1);
    } else if (viewMode === 'weekly') {
      newD.setDate(newD.getDate() + 7);
    } else {
      newD.setDate(newD.getDate() + 1);
    }
    setCurrentDate(newD);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Filtered events
  const filteredEvents = useMemo(() => {
    if (selectedFilterType === 'all') return events;
    return events.filter(e => e.type === selectedFilterType);
  }, [events, selectedFilterType]);

  // Calendar matrix calculations for Monthly View
  const monthMatrix = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const startingDayOfWeek = firstDayOfMonth.getDay(); // 0 = Sun

    const lastDayOfMonth = new Date(year, month + 1, 0);
    const totalDaysInMonth = lastDayOfMonth.getDate();

    const prevMonthLastDay = new Date(year, month, 0).getDate();

    const weeks = [];
    let dayCounter = 1;
    let nextMonthDayCounter = 1;

    for (let w = 0; w < 6; w++) {
      const weekDays = [];
      for (let d = 0; d < 7; d++) {
        if (w === 0 && d < startingDayOfWeek) {
          // Previous month padding day
          const prevDay = prevMonthLastDay - (startingDayOfWeek - 1 - d);
          const pMonth = month === 0 ? 11 : month - 1;
          const pYear = month === 0 ? year - 1 : year;
          const dateStr = `${pYear}-${String(pMonth + 1).padStart(2, '0')}-${String(prevDay).padStart(2, '0')}`;
          weekDays.push({
            dateNum: prevDay,
            dateStr,
            isCurrentMonth: false,
            isToday: false
          });
        } else if (dayCounter > totalDaysInMonth) {
          // Next month padding day
          const nMonth = month === 11 ? 0 : month + 1;
          const nYear = month === 11 ? year + 1 : year;
          const dateStr = `${nYear}-${String(nMonth + 1).padStart(2, '0')}-${String(nextMonthDayCounter).padStart(2, '0')}`;
          weekDays.push({
            dateNum: nextMonthDayCounter,
            dateStr,
            isCurrentMonth: false,
            isToday: false
          });
          nextMonthDayCounter++;
        } else {
          // Current month day
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayCounter).padStart(2, '0')}`;
          const todayISO = formatDateToISO(new Date());
          weekDays.push({
            dateNum: dayCounter,
            dateStr,
            isCurrentMonth: true,
            isToday: dateStr === todayISO
          });
          dayCounter++;
        }
      }
      weeks.push(weekDays);
      if (dayCounter > totalDaysInMonth && nextMonthDayCounter > 7) break;
    }
    return weeks;
  }, [currentDate]);

  // Weekly View Calculations (7 days surrounding currentDate starting from Sunday or Monday)
  const weekDays = useMemo(() => {
    const curr = new Date(currentDate);
    const day = curr.getDay(); // 0 = Sun
    const sunday = new Date(curr);
    sunday.setDate(curr.getDate() - day);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      const dateStr = formatDateToISO(d);
      const todayISO = formatDateToISO(new Date());
      days.push({
        dateObj: d,
        dateStr,
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.getDate(),
        monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
        isToday: dateStr === todayISO
      });
    }
    return days;
  }, [currentDate]);

  // Hours for Weekly Grid (08:00 to 19:00)
  const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  // Calendar External Provider Sync URL Generators
  const generateGoogleCalUrl = (evt: CalendarInterviewEvent) => {
    const startIso = evt.dateStr.replace(/-/g, '') + 'T' + evt.startTime.replace(':', '') + '00Z';
    const endIso = evt.dateStr.replace(/-/g, '') + 'T' + evt.endTime.replace(':', '') + '00Z';
    const title = encodeURIComponent(`Interview: ${evt.company} - ${evt.jobTitle}`);
    const details = encodeURIComponent(`AQENIX AI Job Matching Engine Scheduled Interview\nInterviewer: ${evt.interviewerName} (${evt.interviewerRole})\nType: ${evt.type}\nMeeting URL: ${evt.meetingUrl}\n\nNotes: ${evt.notes}`);
    const location = encodeURIComponent(evt.meetingUrl || evt.location);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startIso}/${endIso}&details=${details}&location=${location}`;
  };

  const generateOutlookUrl = (evt: CalendarInterviewEvent) => {
    const startIso = `${evt.dateStr}T${evt.startTime}:00Z`;
    const endIso = `${evt.dateStr}T${evt.endTime}:00Z`;
    const subject = encodeURIComponent(`Interview: ${evt.company} - ${evt.jobTitle}`);
    const body = encodeURIComponent(`Interview with ${evt.interviewerName} (${evt.interviewerRole})\nMeeting URL: ${evt.meetingUrl}\n\nNotes: ${evt.notes}`);
    const location = encodeURIComponent(evt.meetingUrl || evt.location);
    return `https://outlook.live.com/calendar/0/deeplink/compose?subject=${subject}&startdt=${startIso}&enddt=${endIso}&body=${body}&location=${location}`;
  };

  const downloadICSFile = (evt: CalendarInterviewEvent) => {
    const startIso = evt.dateStr.replace(/-/g, '') + 'T' + evt.startTime.replace(':', '') + '00';
    const endIso = evt.dateStr.replace(/-/g, '') + 'T' + evt.endTime.replace(':', '') + '00';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//AQENIX AI Job Matching Engine//Interview Calendar//EN',
      'BEGIN:VEVENT',
      `UID:interview-${evt.id}@aqenix.ai`,
      `DTSTAMP:${startIso}Z`,
      `DTSTART:${startIso}`,
      `DTEND:${endIso}`,
      `SUMMARY:Interview: ${evt.company} - ${evt.jobTitle}`,
      `DESCRIPTION:Interview with ${evt.interviewerName} (${evt.interviewerRole})\\nType: ${evt.type}\\nMeeting: ${evt.meetingUrl}\\n\\nNotes: ${evt.notes}`,
      `LOCATION:${evt.location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `AQENIX_Interview_${evt.company.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Update event synced providers
    setEvents(prev => prev.map(e => e.id === evt.id ? {
      ...e,
      syncedProviders: Array.from(new Set([...e.syncedProviders, 'apple']))
    } : e));

    setShowSyncSuccessModal(`iCal file exported for ${evt.company}!`);
    setTimeout(() => setShowSyncSuccessModal(null), 3000);
  };

  const handleCopyWebCalFeed = () => {
    const mockFeed = `webcal://api.aqenix.ai/v1/candidate/${candidate.id || 'usr-102'}/calendar.ics`;
    navigator.clipboard.writeText(mockFeed);
    setCopiedFeedUrl(true);
    setTimeout(() => setCopiedFeedUrl(false), 2500);
  };

  const handleSyncToGoogle = (evt: CalendarInterviewEvent) => {
    window.open(generateGoogleCalUrl(evt), '_blank');
    setEvents(prev => prev.map(e => e.id === evt.id ? {
      ...e,
      syncedProviders: Array.from(new Set([...e.syncedProviders, 'google']))
    } : e));
    setShowSyncSuccessModal(`Synced to Google Calendar!`);
    setTimeout(() => setShowSyncSuccessModal(null), 3000);
  };

  const handleSyncToOutlook = (evt: CalendarInterviewEvent) => {
    window.open(generateOutlookUrl(evt), '_blank');
    setEvents(prev => prev.map(e => e.id === evt.id ? {
      ...e,
      syncedProviders: Array.from(new Set([...e.syncedProviders, 'outlook']))
    } : e));
    setShowSyncSuccessModal(`Synced to Outlook Calendar!`);
    setTimeout(() => setShowSyncSuccessModal(null), 3000);
  };

  const handleCreateNewEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventCompany || !newEventJobTitle) return;

    const created: CalendarInterviewEvent = {
      id: `event-${Date.now()}`,
      company: newEventCompany,
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      jobTitle: newEventJobTitle,
      interviewerName: newEventInterviewer || 'Hiring Lead',
      interviewerRole: 'Engineering Manager',
      interviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      dateStr: newEventDate,
      startTime: newEventStartTime,
      endTime: newEventEndTime,
      type: newEventType,
      durationMinutes: 60,
      meetingUrl: newEventMeetingUrl,
      status: 'Confirmed',
      location: 'Google Meet',
      notes: 'Custom interview scheduled via AQENIX Candidate OS.',
      syncedProviders: ['google']
    };

    setEvents([created, ...events]);
    setShowAddModal(false);
    setNewEventCompany('');
    setNewEventJobTitle('');
    setNewEventInterviewer('');
    setShowSyncSuccessModal(`Interview scheduled for ${created.company}!`);
    setTimeout(() => setShowSyncSuccessModal(null), 3000);
  };

  return (
    <div className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-6 font-mono text-white">
      {/* Toast Notification */}
      {showSyncSuccessModal && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-950 border border-emerald-600 text-emerald-300 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-bold">{showSyncSuccessModal}</span>
        </div>
      )}

      {/* Top Banner & Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-extrabold tracking-tight">
              Interview Calendar & Provider Sync
            </h2>
          </div>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Visualize your upcoming recruitment interviews across interactive Weekly & Monthly grids with instant Google Calendar, Outlook, and iCal sync.
          </p>
        </div>

        {/* Action Controls & Feed Sync */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyWebCalFeed}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 text-xs transition-all"
            title="Copy auto-updating WebCal subscription URL"
          >
            <Globe className="w-4 h-4 text-red-500" />
            <span>{copiedFeedUrl ? 'Feed URL Copied!' : 'WebCal Auto-Sync Feed'}</span>
            {copiedFeedUrl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-neutral-500" />}
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Interview</span>
          </button>
        </div>
      </div>

      {/* Secondary Bar: Date Navigator, View Switcher & Type Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-black/60 p-3.5 rounded-2xl border border-neutral-800">
        {/* Date Navigator */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleToday}
            className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-xs font-bold text-white transition-all"
          >
            Today
          </button>

          <button
            onClick={handleNext}
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="text-sm font-extrabold text-white ml-2">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
        </div>

        {/* View Switcher & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Filter Dropdown */}
          <div className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-xl text-xs">
            <Filter className="w-3.5 h-3.5 text-red-500" />
            <select
              value={selectedFilterType}
              onChange={(e) => setSelectedFilterType(e.target.value)}
              className="bg-transparent text-neutral-300 focus:outline-none text-xs cursor-pointer font-mono"
            >
              <option value="all">All Interview Types</option>
              <option value="Technical System Architecture">System Architecture</option>
              <option value="Live Coding & Algorithms">Live Coding</option>
              <option value="Behavioral & Leadership">Behavioral & STAR</option>
              <option value="Hiring Manager Sync">Recruiter Sync</option>
              <option value="Executive Review">Executive Review</option>
            </select>
          </div>

          {/* View Mode Buttons */}
          <div className="flex items-center bg-neutral-900 p-1 rounded-xl border border-neutral-800 text-xs">
            <button
              onClick={() => setViewMode('monthly')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewMode === 'monthly'
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Monthly Grid
            </button>

            <button
              onClick={() => setViewMode('weekly')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewMode === 'weekly'
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Weekly Grid
            </button>

            <button
              onClick={() => setViewMode('agenda')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewMode === 'agenda'
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Agenda List
            </button>
          </div>
        </div>
      </div>

      {/* --- MONTHLY GRID VIEW --- */}
      {viewMode === 'monthly' && (
        <div className="space-y-3">
          {/* Day of Week Labels */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-neutral-400 uppercase tracking-wider py-1 font-mono">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Month Matrix Grid */}
          <div className="space-y-2">
            {monthMatrix.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-cols-7 gap-2">
                {week.map((cell, dIdx) => {
                  const dayEvents = filteredEvents.filter(e => e.dateStr === cell.dateStr);
                  return (
                    <div
                      key={dIdx}
                      className={`min-h-[110px] sm:min-h-[125px] p-2 rounded-2xl border transition-all flex flex-col justify-between ${
                        cell.isToday
                          ? 'bg-red-950/20 border-red-600/80 shadow-lg shadow-red-950/40'
                          : cell.isCurrentMonth
                          ? 'bg-black/80 border-neutral-800/80 hover:border-neutral-700'
                          : 'bg-black/30 border-neutral-900 opacity-40'
                      }`}
                    >
                      {/* Date Header */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-mono font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                            cell.isToday
                              ? 'bg-red-600 text-white shadow-sm shadow-red-600'
                              : cell.isCurrentMonth
                              ? 'text-neutral-300'
                              : 'text-neutral-600'
                          }`}
                        >
                          {cell.dateNum}
                        </span>

                        {dayEvents.length > 0 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-950 text-red-400 border border-red-800">
                            {dayEvents.length} {dayEvents.length === 1 ? 'Interview' : 'Interviews'}
                          </span>
                        )}
                      </div>

                      {/* Events List inside Day Cell */}
                      <div className="space-y-1.5 my-1 flex-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                        {dayEvents.map((evt) => (
                          <button
                            key={evt.id}
                            onClick={() => setSelectedEvent(evt)}
                            className="w-full text-left p-1.5 rounded-lg bg-neutral-900 border border-red-900/40 hover:border-red-500 transition-all group space-y-0.5"
                          >
                            <div className="flex items-center justify-between text-[10px] font-bold text-red-400">
                              <span className="truncate">{evt.company}</span>
                              <span>{evt.startTime}</span>
                            </div>
                            <div className="text-[10px] text-neutral-300 truncate font-sans font-medium">
                              {evt.jobTitle}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- WEEKLY GRID VIEW --- */}
      {viewMode === 'weekly' && (
        <div className="space-y-3 overflow-x-auto">
          <div className="min-w-[800px] space-y-2">
            {/* Week Header Days */}
            <div className="grid grid-cols-8 gap-2 text-center text-xs font-bold font-mono">
              <div className="text-neutral-500 py-2">Time</div>
              {weekDays.map((wd) => (
                <div
                  key={wd.dateStr}
                  className={`p-2 rounded-xl border ${
                    wd.isToday
                      ? 'bg-red-950/40 border-red-600 text-white'
                      : 'bg-black/80 border-neutral-800 text-neutral-300'
                  }`}
                >
                  <span className="block text-[10px] uppercase text-neutral-400">{wd.dayName}</span>
                  <span className="text-sm font-extrabold">{wd.monthShort} {wd.dayNum}</span>
                </div>
              ))}
            </div>

            {/* Time Slot Rows */}
            <div className="space-y-1">
              {hours.map((hr) => {
                const hrNum = parseInt(hr.split(':')[0], 10);
                return (
                  <div key={hr} className="grid grid-cols-8 gap-2 items-stretch min-h-[52px]">
                    {/* Time Label */}
                    <div className="text-[11px] font-mono text-neutral-500 font-bold flex items-center justify-center border-r border-neutral-900 pr-2">
                      {hr}
                    </div>

                    {/* Days Columns */}
                    {weekDays.map((wd) => {
                      const hourEvents = filteredEvents.filter(e => {
                        if (e.dateStr !== wd.dateStr) return false;
                        const eventStartHr = parseInt(e.startTime.split(':')[0], 10);
                        return eventStartHr === hrNum;
                      });

                      return (
                        <div
                          key={wd.dateStr}
                          className={`p-1 rounded-xl border transition-all flex flex-col justify-center ${
                            wd.isToday ? 'bg-red-950/10 border-red-900/30' : 'bg-black/50 border-neutral-900/80'
                          }`}
                        >
                          {hourEvents.map((evt) => (
                            <button
                              key={evt.id}
                              onClick={() => setSelectedEvent(evt)}
                              className="w-full text-left p-2 rounded-lg bg-gradient-to-r from-red-950 to-neutral-900 border border-red-600/60 hover:border-red-500 shadow-md space-y-1 group transition-all"
                            >
                              <div className="flex items-center justify-between text-[10px] font-bold text-red-400">
                                <span>{evt.startTime} - {evt.endTime}</span>
                                <span className="px-1 py-0.2 bg-red-900 text-white rounded text-[8px]">{evt.company.substring(0, 8)}</span>
                              </div>
                              <div className="text-[11px] font-bold text-white truncate font-sans">
                                {evt.jobTitle}
                              </div>
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- AGENDA LIST VIEW --- */}
      {viewMode === 'agenda' && (
        <div className="space-y-4">
          {filteredEvents.length === 0 ? (
            <div className="p-12 text-center text-xs text-neutral-400 font-mono bg-black/60 border border-neutral-800 rounded-2xl">
              No interview sessions scheduled matching the selected filter criteria.
            </div>
          ) : (
            <div className="space-y-3 font-mono">
              {filteredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-black/80 border border-neutral-800 hover:border-red-800/60 p-5 rounded-2xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={evt.companyLogo}
                      alt={evt.company}
                      className="w-12 h-12 rounded-xl object-cover border border-neutral-800"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold">
                          {evt.type}
                        </span>
                        <span className="text-xs text-neutral-400">{evt.dateStr} • {evt.startTime} - {evt.endTime}</span>
                      </div>
                      <h3 className="text-sm font-bold text-white">{evt.jobTitle}</h3>
                      <p className="text-xs text-neutral-300 font-sans">
                        {evt.company} • Interviewer: <span className="text-white font-bold">{evt.interviewerName}</span> ({evt.interviewerRole})
                      </p>
                    </div>
                  </div>

                  {/* Provider Sync Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => handleSyncToGoogle(evt)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                    >
                      <Globe className="w-3.5 h-3.5 text-blue-400" />
                      <span>Google Cal</span>
                    </button>

                    <button
                      onClick={() => handleSyncToOutlook(evt)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                    >
                      <Share2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>Outlook</span>
                    </button>

                    <button
                      onClick={() => downloadICSFile(evt)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      <span>iCal .ics</span>
                    </button>

                    <button
                      onClick={() => setSelectedEvent(evt)}
                      className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 text-white text-xs font-bold shadow-md hover:from-red-500 hover:to-rose-600 transition-all"
                    >
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* --- EVENT DETAIL MODAL --- */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-red-900/50 rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-6 glass-panel-red shadow-2xl font-mono text-white relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-black border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4">
              <img
                src={selectedEvent.companyLogo}
                alt={selectedEvent.company}
                className="w-14 h-14 rounded-2xl object-cover border border-neutral-800"
              />
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold">
                  {selectedEvent.type}
                </span>
                <h3 className="text-lg font-black text-white">{selectedEvent.jobTitle}</h3>
                <p className="text-xs text-neutral-300 font-sans">{selectedEvent.company}</p>
              </div>
            </div>

            {/* Date & Interviewer Specs */}
            <div className="grid grid-cols-2 gap-3 bg-black/80 p-4 rounded-2xl border border-neutral-800 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Date & Time</span>
                <span className="font-bold text-white block">{selectedEvent.dateStr}</span>
                <span className="text-neutral-400 block">{selectedEvent.startTime} - {selectedEvent.endTime} ({selectedEvent.durationMinutes} mins)</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Interviewer</span>
                <div className="flex items-center gap-2">
                  <img src={selectedEvent.interviewerAvatar} alt={selectedEvent.interviewerName} className="w-6 h-6 rounded-full object-cover" />
                  <span className="font-bold text-white">{selectedEvent.interviewerName}</span>
                </div>
                <span className="text-neutral-400 text-[11px] block">{selectedEvent.interviewerRole}</span>
              </div>
            </div>

            {/* Notes & Video Link */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Preparation Guidance & Context Notes</span>
              <p className="text-xs text-neutral-300 bg-black/60 p-3.5 rounded-xl border border-neutral-800 font-sans leading-relaxed">
                {selectedEvent.notes}
              </p>
            </div>

            {/* Direct Video Join Button */}
            <a
              href={selectedEvent.meetingUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
            >
              <Video className="w-4 h-4" />
              <span>Launch Video Conference Call ({selectedEvent.location})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* External Calendar Provider Sync Buttons */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Sync Event with Calendar Provider</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleSyncToGoogle(selectedEvent)}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-black border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span>Google Cal</span>
                </button>

                <button
                  onClick={() => handleSyncToOutlook(selectedEvent)}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-black border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                >
                  <Share2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Outlook</span>
                </button>

                <button
                  onClick={() => downloadICSFile(selectedEvent)}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-black border border-neutral-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-neutral-700 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  <span>iCal .ics</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- SCHEDULE NEW INTERVIEW MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateNewEvent}
            className="bg-[#111111] border border-red-900/50 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 glass-panel-red shadow-2xl font-mono text-white relative animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-black border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Plus className="w-5 h-5 text-red-500" />
                <span>Schedule New Interview Session</span>
              </h3>
              <p className="text-xs text-neutral-400 font-sans">
                Manually record a scheduled interview to display on your candidate calendar matrix.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-neutral-400 uppercase font-bold text-[10px]">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google DeepMind"
                  value={newEventCompany}
                  onChange={(e) => setNewEventCompany(e.target.value)}
                  className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-neutral-400 uppercase font-bold text-[10px]">Job Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior AI Infrastructure Engineer"
                  value={newEventJobTitle}
                  onChange={(e) => setNewEventJobTitle(e.target.value)}
                  className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-neutral-400 uppercase font-bold text-[10px]">Interview Date</label>
                  <input
                    type="date"
                    required
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-neutral-400 uppercase font-bold text-[10px]">Type</label>
                  <select
                    value={newEventType}
                    onChange={(e) => setNewEventType(e.target.value as CalendarInterviewEvent['type'])}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                  >
                    <option value="Technical System Architecture">System Architecture</option>
                    <option value="Live Coding & Algorithms">Live Coding</option>
                    <option value="Behavioral & Leadership">Behavioral & STAR</option>
                    <option value="Hiring Manager Sync">Recruiter Sync</option>
                    <option value="Executive Review">Executive Review</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-neutral-400 uppercase font-bold text-[10px]">Start Time</label>
                  <input
                    type="time"
                    value={newEventStartTime}
                    onChange={(e) => setNewEventStartTime(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-neutral-400 uppercase font-bold text-[10px]">End Time</label>
                  <input
                    type="time"
                    value={newEventEndTime}
                    onChange={(e) => setNewEventEndTime(e.target.value)}
                    className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-neutral-400 uppercase font-bold text-[10px]">Interviewer Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={newEventInterviewer}
                  onChange={(e) => setNewEventInterviewer(e.target.value)}
                  className="w-full bg-black border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-red-500 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
            >
              Confirm & Save to Interview Calendar
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
