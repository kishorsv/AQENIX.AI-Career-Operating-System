import React, { useState } from 'react';
import { UserProfile, Application } from '../types';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Video,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  Building2,
  Briefcase,
  X,
  Plus,
  Send,
  CalendarCheck,
  Zap,
  Bell,
  ExternalLink,
  ShieldCheck,
  FileText,
  RefreshCw,
  PhoneCall
} from 'lucide-react';

interface InterviewSchedulerProps {
  candidate: UserProfile;
  applications: Application[];
  onNavigateTab?: (tab: string) => void;
}

interface InterviewSlot {
  id: string;
  time: string;
  interviewerName: string;
  interviewerRole: string;
  interviewerAvatar: string;
  available: boolean;
  type: 'Technical System Architecture' | 'Live Coding & Algorithms' | 'Behavioral & Leadership' | 'Hiring Manager Sync';
  durationMinutes: number;
}

interface ScheduledInterview {
  id: string;
  company: string;
  companyLogo: string;
  jobTitle: string;
  interviewerName: string;
  interviewerRole: string;
  interviewerAvatar: string;
  date: string;
  time: string;
  type: string;
  durationMinutes: number;
  meetingUrl: string;
  status: 'Confirmed' | 'Pending Reschedule' | 'Completed';
  calendarSynced: boolean;
}

// Generate upcoming 7 dates starting tomorrow
const getUpcomingDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = d.getDate();
    const dateStr = d.toISOString().split('T')[0];
    dates.push({
      dateStr,
      displayDay: dayName,
      displayDate: `${monthName} ${dayNum}`,
      isWeekend: d.getDay() === 0 || d.getDay() === 6
    });
  }
  return dates;
};

export const InterviewScheduler: React.FC<InterviewSchedulerProps> = ({
  candidate,
  applications,
  onNavigateTab
}) => {
  const availableDates = getUpcomingDates();
  const [selectedDateStr, setSelectedDateStr] = useState<string>(availableDates[0].dateStr);
  const [selectedAppId, setSelectedAppId] = useState<string>(applications[0]?.id || 'app-1');
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [candidateNotes, setCandidateNotes] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [calendarSyncEnabled, setCalendarSyncEnabled] = useState(true);
  const [smsReminderEnabled, setSmsReminderEnabled] = useState(true);

  // Mock list of already scheduled upcoming interviews
  const [scheduledInterviews, setScheduledInterviews] = useState<ScheduledInterview[]>([
    {
      id: 'sched-1',
      company: 'Neural Systems AI',
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Staff AI Systems Architect',
      interviewerName: 'Dr. Marcus Vance',
      interviewerRole: 'VP of AI Engineering',
      interviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      date: availableDates[1]?.displayDate || 'Tomorrow',
      time: '10:00 AM - 11:00 AM PST',
      type: 'Technical System Architecture',
      durationMinutes: 60,
      meetingUrl: 'https://meet.neural.ai/room/arch-review-882',
      status: 'Confirmed',
      calendarSynced: true
    },
    {
      id: 'sched-2',
      company: 'Apex Cyber Intelligence',
      companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=100',
      jobTitle: 'Principal Security Engineer',
      interviewerName: 'Elena Rostova',
      interviewerRole: 'Head of Infrastructure Security',
      interviewerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      date: availableDates[3]?.displayDate || 'In 3 Days',
      time: '2:30 PM - 3:30 PM PST',
      type: 'Behavioral & Leadership',
      durationMinutes: 45,
      meetingUrl: 'https://meet.google.com/apex-sec-1029',
      status: 'Confirmed',
      calendarSynced: true
    }
  ]);

  // Mock available time slots per date
  const timeSlotsByDate: Record<string, InterviewSlot[]> = {
    default: [
      {
        id: 'slot-1',
        time: '09:00 AM PST',
        interviewerName: 'Sarah Jenkins',
        interviewerRole: 'Lead Technical Recruiter',
        interviewerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
        available: true,
        type: 'Hiring Manager Sync',
        durationMinutes: 30
      },
      {
        id: 'slot-2',
        time: '10:30 AM PST',
        interviewerName: 'Dr. Marcus Vance',
        interviewerRole: 'VP of Engineering',
        interviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        available: true,
        type: 'Technical System Architecture',
        durationMinutes: 60
      },
      {
        id: 'slot-3',
        time: '01:00 PM PST',
        interviewerName: 'Alex Chen',
        interviewerRole: 'Staff Software Engineer',
        interviewerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        available: false, // already booked
        type: 'Live Coding & Algorithms',
        durationMinutes: 60
      },
      {
        id: 'slot-4',
        time: '02:30 PM PST',
        interviewerName: 'David K. Miller',
        interviewerRole: 'Director of AI Infrastructure',
        interviewerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        available: true,
        type: 'Technical System Architecture',
        durationMinutes: 60
      },
      {
        id: 'slot-5',
        time: '04:00 PM PST',
        interviewerName: 'Elena Rostova',
        interviewerRole: 'Head of Talent',
        interviewerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
        available: true,
        type: 'Behavioral & Leadership',
        durationMinutes: 45
      }
    ]
  };

  const currentSlots = timeSlotsByDate[selectedDateStr] || timeSlotsByDate.default;
  const activeApp = applications.find(a => a.id === selectedAppId) || applications[0] || {
    id: 'app-1',
    jobTitle: 'Staff AI Systems Architect',
    company: 'Neural Systems AI',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100'
  };

  const selectedSlot = currentSlots.find(s => s.id === selectedSlotId);

  const handleBookInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    setIsBooking(true);
    setTimeout(() => {
      setIsBooking(false);
      const chosenDateObj = availableDates.find(d => d.dateStr === selectedDateStr);
      const newInterview: ScheduledInterview = {
        id: `sched-${Date.now()}`,
        company: activeApp.company,
        companyLogo: activeApp.companyLogo,
        jobTitle: activeApp.jobTitle,
        interviewerName: selectedSlot.interviewerName,
        interviewerRole: selectedSlot.interviewerRole,
        interviewerAvatar: selectedSlot.interviewerAvatar,
        date: chosenDateObj ? chosenDateObj.displayDate : selectedDateStr,
        time: selectedSlot.time,
        type: selectedSlot.type,
        durationMinutes: selectedSlot.durationMinutes,
        meetingUrl: `https://meet.google.com/aura-${Math.floor(100 + Math.random() * 900)}`,
        status: 'Confirmed',
        calendarSynced: calendarSyncEnabled
      };

      setScheduledInterviews([newInterview, ...scheduledInterviews]);
      setShowSuccessModal(true);
      setSelectedSlotId(null);
      setCandidateNotes('');
    }, 1200);
  };

  const handleCancelInterview = (id: string) => {
    setScheduledInterviews(scheduledInterviews.filter(i => i.id !== id));
  };

  return (
    <div className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-8 font-mono">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              Self-Service Interview Scheduler
            </h2>
          </div>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Select preferred interview slots directly with engineering leads and hiring managers with automated calendar sync.
          </p>
        </div>

        {/* Calendar Sync Badges */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCalendarSyncEnabled(!calendarSyncEnabled)}
            className={`px-3 py-2 rounded-xl border text-xs flex items-center gap-2 transition-all ${
              calendarSyncEnabled
                ? 'bg-emerald-950/60 border-emerald-800 text-emerald-400 font-bold'
                : 'bg-black border-neutral-800 text-neutral-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Google Calendar Synced</span>
          </button>
          <button
            type="button"
            onClick={() => setSmsReminderEnabled(!smsReminderEnabled)}
            className={`px-3 py-2 rounded-xl border text-xs flex items-center gap-2 transition-all ${
              smsReminderEnabled
                ? 'bg-red-950/60 border-red-800 text-red-400 font-bold'
                : 'bg-black border-neutral-800 text-neutral-400'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>SMS Alerts Active</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Scheduler Controls & Upcoming Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Booking Selector */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Select Active Application */}
          <div className="space-y-2">
            <label className="text-xs text-neutral-300 font-bold flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-red-500" />
                <span>1. Select Application / Position</span>
              </span>
              <span className="text-[10px] text-neutral-400 font-sans">Active Shortlists</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {applications.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => { setSelectedAppId(app.id); setSelectedSlotId(null); }}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                    selectedAppId === app.id
                      ? 'bg-gradient-to-r from-red-950/80 to-black border-red-500 shadow-md shadow-red-900/20'
                      : 'bg-black border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <img src={app.companyLogo} alt={app.company} className="w-9 h-9 rounded-xl object-cover border border-neutral-800 shrink-0" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{app.jobTitle}</h4>
                    <p className="text-[10px] text-neutral-400 truncate">{app.company}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Date (Next 7 Days Horizontal Scroll) */}
          <div className="space-y-2">
            <label className="text-xs text-neutral-300 font-bold flex items-center gap-1.5">
              <CalendarCheck className="w-4 h-4 text-red-500" />
              <span>2. Choose Preferred Interview Date</span>
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
              {availableDates.map((d) => (
                <button
                  key={d.dateStr}
                  type="button"
                  disabled={d.isWeekend}
                  onClick={() => { setSelectedDateStr(d.dateStr); setSelectedSlotId(null); }}
                  className={`p-3 rounded-2xl border min-w-[90px] text-center transition-all shrink-0 ${
                    d.isWeekend
                      ? 'bg-black/40 border-neutral-900 text-neutral-600 cursor-not-allowed'
                      : selectedDateStr === d.dateStr
                      ? 'bg-gradient-to-b from-red-600 to-rose-700 text-white font-bold border-red-500 shadow-lg shadow-red-600/30'
                      : 'bg-black border-neutral-800 hover:border-neutral-700 text-neutral-300'
                  }`}
                >
                  <span className="text-[10px] uppercase block tracking-wider opacity-80">{d.displayDay}</span>
                  <span className="text-sm font-extrabold block mt-0.5">{d.displayDate.split(' ')[1]}</span>
                  <span className="text-[9px] block opacity-70 mt-0.5">{d.displayDate.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Available Time Slots */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs text-neutral-300 font-bold flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-red-500" />
                <span>3. Select Time Slot & Interviewer</span>
              </label>
              <span className="text-[10px] text-emerald-400 font-sans flex items-center gap-1">
                <Zap className="w-3 h-3" /> Live Calendar Availability
              </span>
            </div>

            <div className="space-y-2">
              {currentSlots.map((slot) => (
                <div
                  key={slot.id}
                  onClick={() => slot.available && setSelectedSlotId(slot.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    !slot.available
                      ? 'bg-black/30 border-neutral-900 opacity-50 cursor-not-allowed'
                      : selectedSlotId === slot.id
                      ? 'bg-gradient-to-r from-red-950/90 via-black to-red-950/40 border-red-500 shadow-lg shadow-red-900/30'
                      : 'bg-black border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={slot.interviewerAvatar}
                      alt={slot.interviewerName}
                      className="w-10 h-10 rounded-xl object-cover border border-neutral-800 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{slot.time}</span>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-neutral-900 text-neutral-300 border border-neutral-800">
                          {slot.durationMinutes} Min
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-300 mt-0.5">{slot.interviewerName} • <span className="text-neutral-400">{slot.interviewerRole}</span></p>
                      <span className="text-[10px] text-red-400 font-sans block mt-0.5">{slot.type}</span>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    {slot.available ? (
                      <span
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-block ${
                          selectedSlotId === slot.id
                            ? 'bg-red-600 text-white shadow-md'
                            : 'bg-neutral-900 text-neutral-300 hover:text-white'
                        }`}
                      >
                        {selectedSlotId === slot.id ? 'Selected' : 'Choose Slot'}
                      </span>
                    ) : (
                      <span className="text-[10px] text-neutral-600 font-bold">Already Booked</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Confirmation Form */}
          {selectedSlot && (
            <form onSubmit={handleBookInterview} className="p-4 rounded-2xl bg-black border border-red-800/60 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-neutral-800 text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Confirm Schedule for {activeApp.jobTitle}</span>
                </span>
                <span className="text-emerald-400 font-bold">{selectedSlot.time}</span>
              </div>

              <div>
                <label className="text-[11px] text-neutral-300 block mb-1">Optional Notes for Interviewer (Prep Topics / Questions)</label>
                <textarea
                  value={candidateNotes}
                  onChange={(e) => setCandidateNotes(e.target.value)}
                  placeholder="e.g. I am excited to discuss my experience with distributed KV stores and PyTorch fine-tuning..."
                  className="w-full p-2.5 rounded-xl bg-[#111111] text-white border border-neutral-800 text-xs focus:outline-none focus:border-red-500 font-sans"
                  rows={2}
                />
              </div>

              <button
                type="submit"
                disabled={isBooking}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 text-white font-extrabold text-xs shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 transition-all"
              >
                {isBooking ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Confirming Interview Reservation...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm & Send Calendar Invite</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Confirmed Upcoming Interviews */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-red-500" />
              <span>Confirmed Upcoming Interviews ({scheduledInterviews.length})</span>
            </h3>
          </div>

          {scheduledInterviews.length === 0 ? (
            <div className="p-8 text-center bg-black border border-neutral-800 rounded-2xl text-xs text-neutral-400">
              No upcoming interviews scheduled yet. Pick a time slot on the left to reserve your spot!
            </div>
          ) : (
            <div className="space-y-3">
              {scheduledInterviews.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-black border border-red-900/40 hover:border-red-700/60 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img src={item.companyLogo} alt={item.company} className="w-10 h-10 rounded-xl object-cover border border-neutral-800 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.jobTitle}</h4>
                        <p className="text-[11px] text-neutral-400">{item.company}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {item.status}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#111111] border border-neutral-900 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-neutral-300 font-bold">
                      <span className="flex items-center gap-1.5 text-red-400">
                        <CalendarIcon className="w-3.5 h-3.5" /> {item.date}
                      </span>
                      <span className="text-white">{item.time}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-neutral-900">
                      <div className="flex items-center gap-2">
                        <img src={item.interviewerAvatar} alt={item.interviewerName} className="w-5 h-5 rounded-full object-cover" />
                        <span className="text-neutral-300 font-sans">{item.interviewerName}</span>
                      </div>
                      <span className="text-neutral-400 text-[10px]">{item.type}</span>
                    </div>
                  </div>

                  {/* Actions & Meeting Link */}
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={item.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Join Meeting Room</span>
                    </a>

                    {onNavigateTab && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('interview')}
                        className="py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-[11px] font-bold flex items-center gap-1"
                        title="Practice AI Mock Interview for this role"
                      >
                        <Zap className="w-3 h-3 text-red-500" />
                        <span>Mock Prep</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCancelInterview(item.id)}
                      className="p-2 rounded-xl bg-neutral-900 hover:bg-red-950 text-neutral-400 hover:text-red-400 transition-all"
                      title="Cancel / Reschedule Interview"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* AI Prep Tip Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-red-950/40 via-black to-neutral-900 border border-red-800/40 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
              <span>AURA AI Interview Coach Recommendation</span>
            </div>
            <p className="text-[11px] text-neutral-300 font-sans leading-relaxed">
              We recommend completing a 15-minute mock simulation using our <span className="text-red-400 font-bold">Neural Voice Coach</span> before your scheduled live interview to practice STAR method answers.
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-[#111111] border border-red-900/50 rounded-3xl p-6 space-y-5 text-center glass-panel-red relative">
            <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-white">Interview Reserved Successfully!</h3>
              <p className="text-xs text-neutral-300 font-sans">
                A calendar invitation with meeting details and video link has been sent to your email and added to your dashboard.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-black border border-neutral-800 text-xs text-left space-y-1 font-mono">
              <div className="text-neutral-400 text-[10px]">RESERVATION SUMMARY</div>
              <div className="text-white font-bold">{activeApp.jobTitle}</div>
              <div className="text-red-400 text-[11px]">{activeApp.company}</div>
            </div>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs"
            >
              Done & Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
