import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  FileText,
  Printer,
  MessageSquare,
  Bell,
  Phone,
  Volume2,
  MapPin,
  UserCheck,
  Send,
  RefreshCw,
  Award
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAccessibility } from '../context/AccessibilityContext';

export function ExamDayCompanionView() {
  const { bookings, scribes, userRole } = useApp();
  const { speakText, triggerSound } = useAccessibility();

  const activeBooking =
    bookings.find((b) => b.status !== 'Completed' && b.status !== 'Cancelled') || bookings[0];

  const [assignedScribeName, setAssignedScribeName] = useState(
    activeBooking?.scribeName || 'Aarav Sharma'
  );
  // 'pending' | 'checked-in' | 'standby-alerted' | 'backup-assigned'
  const [checkInStatus, setCheckInStatus] = useState('pending');
  const [checkInTime, setCheckInTime] = useState(null);

  // Document Kit preview toggle
  const [showKitPreview, setShowKitPreview] = useState(false);

  // Guardian & Parent Updates state
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [guardianName, setGuardianName] = useState('Rajesh Verma');
  const [guardianPhone, setGuardianPhone] = useState('+91 98110 44210');
  const [updateChannel, setUpdateChannel] = useState('WhatsApp'); // 'WhatsApp' | 'SMS' | 'Both'
  const [sentUpdates, setSentUpdates] = useState([]);

  const standbyPool = scribes.slice(0, 3);

  const milestones = [
    {
      id: 'checkin',
      label: 'Scribe 2-Hour Check-In Confirmed',
      message: `${assignedScribeName} confirmed 2-hour pre-exam check-in for ${activeBooking?.examName || 'upcoming exam'}.`
    },
    {
      id: 'arrived',
      label: 'Student & Scribe Arrived at Exam Centre',
      message: `Candidate Rahul Verma and scribe ${assignedScribeName} have safely arrived at ${activeBooking?.centre || 'the exam centre'}.`
    },
    {
      id: 'verified',
      label: 'Invigilator Document Verification Complete',
      message: `Exam-Day Document Kit (Form-I, Education Proof & ID) verified at the exam hall.`
    },
    {
      id: 'completed',
      label: 'Examination Completed Safely',
      message: `${activeBooking?.examName || 'Examination'} completed smoothly. Heading out from the exam centre.`
    }
  ];

  const handleConfirmCheckIn = () => {
    triggerSound('success');
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckInStatus('checked-in');
    setCheckInTime(now);
    speakText(`Scribe ${assignedScribeName} has confirmed the 2-hour pre-exam check-in at ${now}.`);
  };

  const handleTriggerStandby = () => {
    triggerSound('emergency');
    setCheckInStatus('standby-alerted');
    speakText(
      'Assigned scribe did not confirm in time. Alerting verified nearby standby scribes in the backup pool.'
    );
  };

  const handleAssignBackup = (scribe) => {
    triggerSound('success');
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAssignedScribeName(scribe.name);
    setCheckInStatus('backup-assigned');
    setCheckInTime(now);
    speakText(`Backup scribe ${scribe.name} assigned and confirmed at ${now}.`);
  };

  const handleResetCheckIn = () => {
    triggerSound('click');
    setAssignedScribeName(activeBooking?.scribeName || 'Aarav Sharma');
    setCheckInStatus('pending');
    setCheckInTime(null);
  };

  const handlePrintKit = () => {
    triggerSound('success');
    setShowKitPreview(true);
    speakText('Preparing printable Accessible Exam-Day Document Kit.');
    setTimeout(() => window.print(), 250);
  };

  const handleSendMilestone = (milestone) => {
    if (!guardianConsent) {
      triggerSound('error');
      speakText('Please enable candidate permission before sending guardian updates.');
      return;
    }
    triggerSound('success');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const entry = {
      id: `${milestone.id}-${Date.now()}`,
      time,
      channel: updateChannel,
      recipient: `${guardianName} (${guardianPhone})`,
      label: milestone.label,
      text: milestone.message
    };
    setSentUpdates((prev) => [entry, ...prev]);
    speakText(`${updateChannel} update sent to ${guardianName}: ${milestone.label}.`);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-6 sm:py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-navy text-ivory rounded-2xl sm:rounded-3xl border-4 border-amber p-5 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber text-navy px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Exam Day Companion Mode</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-ivory">
              Safe, Coordinated Exam-Day Support
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
              Make exam day safer and less stressful with 2-hour live scribe check-ins, instant standby backup alerts, an accessible printable document kit, and opt-in guardian updates.
            </p>
          </div>

          <button
            onClick={() =>
              speakText(
                'Exam Day Companion Mode. Track your scribe 2-hour check-in or alert nearby standby scribes, print your accessible exam-day document kit, and send optional SMS or WhatsApp updates to a parent or guardian with your permission.'
              )
            }
            className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] bg-teal hover:bg-teal-light text-white rounded-xl text-xs font-bold shadow shrink-0"
            aria-label="Listen to Exam Day Companion Mode overview"
          >
            <Volume2 className="w-4 h-4 text-amber" />
            <span>Audio Overview</span>
          </button>
        </div>

        {/* Active Exam Context Strip */}
        {activeBooking && (
          <div className="mt-6 pt-5 border-t border-navy-light grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-navy-surface p-3 rounded-xl border border-navy-light">
              <span className="text-amber font-bold block uppercase text-[10px]">Examination</span>
              <span className="font-bold text-white text-sm">{activeBooking.examName}</span>
            </div>
            <div className="bg-navy-surface p-3 rounded-xl border border-navy-light">
              <span className="text-amber font-bold block uppercase text-[10px]">Schedule</span>
              <span className="font-semibold text-gray-200 flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-teal-light shrink-0" />
                {activeBooking.date} • {activeBooking.time}
              </span>
            </div>
            <div className="bg-navy-surface p-3 rounded-xl border border-navy-light">
              <span className="text-amber font-bold block uppercase text-[10px]">Exam Centre</span>
              <span className="font-semibold text-gray-200 flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-teal-light shrink-0" />
                <span className="truncate">{activeBooking.centre}</span>
              </span>
            </div>
            <div className="bg-navy-surface p-3 rounded-xl border border-navy-light">
              <span className="text-amber font-bold block uppercase text-[10px]">
                {userRole === 'volunteer' ? 'Candidate' : 'Assigned Scribe'}
              </span>
              <span className="font-bold text-green-300 flex items-center gap-1 mt-0.5">
                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                {userRole === 'volunteer' ? 'Rahul Verma' : assignedScribeName}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 1. LIVE CHECK-IN & BACKUP SCRIBE POOL */}
      <section
        aria-labelledby="checkin-heading"
        className="bg-white rounded-2xl sm:rounded-3xl border-2 border-ivory-border p-5 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-border pb-4">
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-teal-soft text-teal shrink-0">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal">
                2 Hours Before Exam
              </span>
              <h2 id="checkin-heading" className="text-xl sm:text-2xl font-extrabold text-navy">
                Live Check-In & Backup Scribe Pool
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                Two hours before the exam, the assigned scribe receives a check-in alert. If they don’t confirm or cancel at the last minute, nearby standby scribes are alerted automatically.
              </p>
            </div>
          </div>

          <button
            onClick={handleResetCheckIn}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-navy px-3 py-2 rounded-xl border border-ivory-border self-start sm:self-center shrink-0"
            title="Reset check-in simulation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Status</span>
          </button>
        </div>

        {/* Status Card */}
        <div
          className={`rounded-2xl p-4 sm:p-5 border-2 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
            checkInStatus === 'checked-in' || checkInStatus === 'backup-assigned'
              ? 'bg-green-50 border-green-400'
              : checkInStatus === 'standby-alerted'
              ? 'bg-red-50 border-red-400'
              : 'bg-amber-soft border-amber'
          }`}
        >
          <div className="flex items-start gap-3">
            {checkInStatus === 'checked-in' || checkInStatus === 'backup-assigned' ? (
              <CheckCircle className="w-6 h-6 text-green-700 shrink-0 mt-0.5" />
            ) : checkInStatus === 'standby-alerted' ? (
              <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-6 h-6 text-navy shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-sm sm:text-base font-extrabold text-navy">
                {checkInStatus === 'checked-in' &&
                  `Check-In Confirmed by ${assignedScribeName} (${checkInTime})`}
                {checkInStatus === 'backup-assigned' &&
                  `Backup Scribe Assigned: ${assignedScribeName} (${checkInTime})`}
                {checkInStatus === 'standby-alerted' &&
                  'No-Show / Last-Minute Cancellation — Standby Pool Alerted!'}
                {checkInStatus === 'pending' &&
                  `2-Hour Check-In Alert Sent to ${assignedScribeName}`}
              </p>
              <p className="text-xs text-gray-700 mt-0.5">
                {checkInStatus === 'checked-in' &&
                  'Scribe is confirmed and en route to the examination centre.'}
                {checkInStatus === 'backup-assigned' &&
                  'Standby volunteer accepted the backup dispatch and is heading to your exam centre.'}
                {checkInStatus === 'standby-alerted' &&
                  'Nearby verified volunteers within 10 km have received an urgent dispatch alert. Select a confirmed backup below.'}
                {checkInStatus === 'pending' &&
                  'Waiting for assigned scribe confirmation. If unconfirmed, standby pool triggers automatically.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <button
              onClick={handleConfirmCheckIn}
              className="px-4 py-2.5 min-h-[44px] bg-teal hover:bg-teal-dark text-white font-bold text-xs rounded-xl shadow transition-all"
            >
              Confirm Check-In
            </button>
            <button
              onClick={handleTriggerStandby}
              className="px-4 py-2.5 min-h-[44px] bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow transition-all"
            >
              Alert Standby Pool
            </button>
          </div>
        </div>

        {/* Standby Scribe Pool Cards */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-navy flex items-center gap-2">
              <Users className="w-4 h-4 text-teal" />
              <span>Verified Nearby Standby Scribe Pool (Within 10 km)</span>
            </h3>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">
              {standbyPool.length} Ready on Standby
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {standbyPool.map((scribe) => {
              const isAssignedBackup =
                checkInStatus === 'backup-assigned' && assignedScribeName === scribe.name;
              return (
                <div
                  key={scribe.id}
                  className={`p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 transition-all ${
                    isAssignedBackup
                      ? 'bg-green-50 border-green-500 shadow-md'
                      : 'bg-ivory-light border-ivory-border'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={scribe.photo}
                      alt={scribe.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(scribe.name)}&background=087E8B&color=fff&bold=true`;
                      }}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber shrink-0 bg-teal-soft"
                    />
                    <div className="min-w-0">
                      <p className="font-bold text-navy text-sm truncate">{scribe.name}</p>
                      <p className="text-[11px] text-teal font-semibold truncate">
                        {scribe.city} • {scribe.distanceKm} km away
                      </p>
                      <p className="text-[11px] text-gray-600 truncate">
                        {scribe.subjects.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAssignBackup(scribe)}
                    className={`w-full py-2.5 min-h-[40px] rounded-xl text-xs font-bold transition-all ${
                      isAssignedBackup
                        ? 'bg-green-700 text-white'
                        : 'bg-navy hover:bg-navy-light text-ivory'
                    }`}
                  >
                    {isAssignedBackup ? '✓ Assigned as Backup Scribe' : 'Assign as Backup Scribe'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ACCESSIBLE EXAM-DAY DOCUMENT KIT & 3. GUARDIAN UPDATES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pillar 2: Accessible Exam-Day Document Kit */}
        <section
          aria-labelledby="doc-kit-heading"
          className="bg-white rounded-2xl sm:rounded-3xl border-2 border-ivory-border p-5 sm:p-8 shadow-sm flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-3 rounded-2xl bg-amber-soft text-navy shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal">
                  Invigilator-Ready Bundle
                </span>
                <h2 id="doc-kit-heading" className="text-xl sm:text-2xl font-extrabold text-navy">
                  Accessible Exam-Day Document Kit
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Generate a single printable, accessible PDF containing all documents required by exam-centre invigilators.
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li className="p-3 rounded-xl bg-ivory-light border border-ivory-border flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block">1. Scribe Declaration Form (Form-I)</strong>
                  <span className="text-gray-600 text-xs">
                    Pre-filled undertaking for {activeBooking?.examName || 'Examination'} with {assignedScribeName}.
                  </span>
                </div>
              </li>
              <li className="p-3 rounded-xl bg-ivory-light border border-ivory-border flex items-start gap-2.5">
                <Award className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block">2. Educational Qualification Proof</strong>
                  <span className="text-gray-600 text-xs">
                    Verified scribe academic certificate & stream eligibility summary.
                  </span>
                </div>
              </li>
              <li className="p-3 rounded-xl bg-ivory-light border border-ivory-border flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy block">3. Verified Scribe ID Card</strong>
                  <span className="text-gray-600 text-xs">
                    Government-issued ID verification & Sahpathi Scribe Badge.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handlePrintKit}
              className="flex-1 px-5 py-3 min-h-[44px] bg-teal hover:bg-teal-dark text-white font-extrabold text-xs sm:text-sm rounded-xl shadow flex items-center justify-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4 text-amber" />
              <span>Print / Save Accessible PDF</span>
            </button>
            <button
              onClick={() => {
                triggerSound('click');
                setShowKitPreview(!showKitPreview);
              }}
              className="px-4 py-3 min-h-[44px] bg-navy hover:bg-navy-light text-ivory font-bold text-xs sm:text-sm rounded-xl transition-all"
            >
              {showKitPreview ? 'Hide Kit Preview' : 'Preview Kit'}
            </button>
          </div>

          {showKitPreview && (
            <div className="p-4 sm:p-5 rounded-2xl border-2 border-dashed border-navy bg-ivory text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-ivory-border pb-2">
                <strong className="text-navy uppercase">Sahpathi Exam-Day Kit Preview</strong>
                <span className="text-teal font-bold">RPwD Act 2016 Compliant</span>
              </div>
              <p><strong>Candidate:</strong> Rahul Verma</p>
              <p><strong>Assigned Scribe:</strong> {assignedScribeName} (ID Verified • Degree Verified)</p>
              <p><strong>Examination:</strong> {activeBooking?.examName || 'CBSE Class 12 Physics'}</p>
              <p><strong>Centre:</strong> {activeBooking?.centre || 'DPS R.K. Puram, New Delhi'}</p>
              <p className="text-[11px] text-gray-600 pt-1">
                Includes: Form-I Declaration • Scribe Educational Proof • Scribe Photo ID Verification.
              </p>
            </div>
          )}
        </section>

        {/* Pillar 3: Guardian & Parent Updates */}
        <section
          aria-labelledby="guardian-updates-heading"
          className="bg-white rounded-2xl sm:rounded-3xl border-2 border-ivory-border p-5 sm:p-8 shadow-sm space-y-5"
        >
          <div className="flex items-start gap-3">
            <div className="p-3 rounded-2xl bg-teal-soft text-teal shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal">
                Optional & Permission-Based
              </span>
              <h2 id="guardian-updates-heading" className="text-xl sm:text-2xl font-extrabold text-navy">
                Guardian & Parent Updates
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                With the candidate’s permission, send optional SMS or WhatsApp updates to a parent or guardian at key exam-day milestones.
              </p>
            </div>
          </div>

          {/* Permission Toggle */}
          <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-soft border border-amber cursor-pointer">
            <input
              type="checkbox"
              checked={guardianConsent}
              onChange={(e) => {
                triggerSound('click');
                setGuardianConsent(e.target.checked);
              }}
              className="mt-1 w-4 h-4 accent-teal shrink-0"
            />
            <span className="text-xs text-navy leading-relaxed font-semibold">
              Candidate Permission: I allow Sahpathi to send optional milestone alerts to my parent/guardian during exam day.
            </span>
          </label>

          {/* Guardian Contact & Channel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-bold text-navy mb-1">Parent / Guardian Name</label>
              <input
                type="text"
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-ivory-border bg-ivory-light text-navy focus:ring-2 focus:ring-teal"
              />
            </div>
            <div>
              <label className="block font-bold text-navy mb-1">Phone Number (SMS / WhatsApp)</label>
              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={guardianPhone}
                  onChange={(e) => setGuardianPhone(e.target.value)}
                  className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-ivory-border bg-ivory-light text-navy focus:ring-2 focus:ring-teal"
                />
              </div>
            </div>
          </div>

          {/* Channel Selector */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-navy mr-1">Notify via:</span>
            {['WhatsApp', 'SMS', 'Both'].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  triggerSound('click');
                  setUpdateChannel(ch);
                }}
                className={`px-3 py-1.5 rounded-lg font-bold border transition-all ${
                  updateChannel === ch
                    ? 'bg-teal text-white border-teal'
                    : 'bg-ivory-light text-navy border-ivory-border hover:bg-ivory-muted'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>

          {/* Milestone Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-navy">Send Key Milestone Update:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {milestones.map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleSendMilestone(m)}
                  className={`p-2.5 min-h-[42px] rounded-xl text-left text-xs font-bold flex items-center justify-between gap-2 border transition-all ${
                    guardianConsent
                      ? 'bg-ivory-light hover:bg-teal-soft border-ivory-border hover:border-teal text-navy'
                      : 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span className="leading-snug">{m.label}</span>
                  <Send className="w-3.5 h-3.5 text-teal shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Sent Updates Log */}
          {sentUpdates.length > 0 && (
            <div className="pt-3 border-t border-ivory-border space-y-2">
              <p className="text-xs font-bold text-teal uppercase tracking-wider">
                Sent Guardian Updates ({sentUpdates.length})
              </p>
              <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                {sentUpdates.map((u) => (
                  <div
                    key={u.id}
                    className="p-2.5 rounded-xl bg-green-50 border border-green-200 text-xs"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-green-800">
                      <span>
                        ✓ Sent via {u.channel} to {u.recipient}
                      </span>
                      <span>{u.time}</span>
                    </div>
                    <p className="text-gray-700 mt-0.5">{u.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

