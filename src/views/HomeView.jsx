import React from 'react';
import { 
  Search, 
  HeartHandshake, 
  ShieldCheck, 
  Clock, 
  CheckCircle, 
  Award, 
  ArrowRight, 
  Volume2, 
  BookOpen, 
  Users, 
  Sparkles,
  FileText,
  Bell,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SUCCESS_STORIES } from '../data/mockData';

export function HomeView() {
  const { navigateTo, userRole } = useApp();
  const { speakText, triggerSound, wireframeMode } = useAccessibility();
  const isVolunteer = userRole === 'volunteer';

  const handleSpeech = (text) => {
    triggerSound('click');
    speakText(text);
  };

  return (
    <div className="space-y-10 sm:space-y-14 lg:space-y-16 pb-10 sm:pb-12 animate-in fade-in duration-300">
      {/* Wireframe Marker for College Project Presentation */}
      {wireframeMode && (
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-4">
          <div className="p-3 bg-black text-white font-mono text-xs border-2 border-dashed border-yellow-400 rounded-lg flex items-center justify-between">
            <span className="font-bold uppercase tracking-wider">
              [Screen 01 – Homepage Wireframe Layout & Structure]
            </span>
            <span>Desktop & Mobile Responsive Blueprint</span>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section
        aria-labelledby="hero-headline"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-3 sm:pt-5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Hero Copy (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-soft border border-amber/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-navy shadow-sm">
              <img
                src="/sahpathi-logo.jpg"
                alt="Sahpathi Logo"
                className="w-5 h-5 rounded-full object-contain bg-[#F7F6F2] inline-block border border-amber"
              />
              <span>{isVolunteer ? 'Volunteer Scribe Mode' : 'Student Support Mode'}</span>
              <span className="text-gray-400">•</span>
              <span className="text-teal font-extrabold">
                {isVolunteer ? 'Earn Verified Service Hours' : '100% Free & Verified'}
              </span>
            </div>

            <h1
              id="hero-headline"
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-navy tracking-tight leading-[1.15]"
            >
              {isVolunteer ? (
                <>
                  Empower a student&apos;s{' '}
                  <span className="text-teal underline decoration-amber decoration-4 underline-offset-4">
                    exam journey.
                  </span>
                </>
              ) : (
                <>
                  Every student deserves an{' '}
                  <span className="text-teal underline decoration-amber decoration-4 underline-offset-4">
                    equal chance.
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto lg:mx-0">
              {isVolunteer
                ? 'Join our verified network of student and graduate scribes. Choose exams matching your subject strengths, preferred language, and nearby exam centres.'
                : 'Find examination support through a trusted, verified scribe network. Say goodbye to last-minute panic, informal favors, or exam cancellations.'}
            </p>

            <blockquote className="border-l-4 border-amber pl-4 italic text-sm text-gray-600 max-w-xl mx-auto lg:mx-0">
              &ldquo;Where Support Meets Opportunity.&rdquo;
            </blockquote>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              {isVolunteer ? (
                <>
                  <button
                    onClick={() => navigateTo('volunteer-register')}
                    className="w-full sm:w-auto px-8 py-4 bg-amber hover:bg-amber/90 active:scale-95 text-navy font-extrabold text-base rounded-2xl shadow-xl flex items-center justify-center gap-2.5 transition-all focus:ring-4 focus:ring-teal"
                    aria-label="Register as a Volunteer Scribe"
                  >
                    <HeartHandshake className="w-5 h-5 text-navy" />
                    <span>Register as Volunteer</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <button
                    onClick={() => navigateTo('dashboard')}
                    className="w-full sm:w-auto px-8 py-4 bg-navy hover:bg-navy-light active:scale-95 text-ivory font-extrabold text-base rounded-2xl shadow-md border-2 border-amber/50 flex items-center justify-center gap-2.5 transition-all focus:ring-4 focus:ring-amber"
                    aria-label="Open Volunteer Dashboard"
                  >
                    <Users className="w-5 h-5 text-amber" />
                    <span>Volunteer Dashboard</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigateTo('find-scribe')}
                    className="w-full sm:w-auto px-8 py-4 bg-teal hover:bg-teal-dark active:scale-95 text-white font-extrabold text-base rounded-2xl shadow-xl flex items-center justify-center gap-2.5 transition-all focus:ring-4 focus:ring-amber"
                    aria-label="Find a Scribe for your examination"
                  >
                    <Search className="w-5 h-5 text-amber" />
                    <span>Find a Scribe</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <button
                    onClick={() => navigateTo('volunteer-register')}
                    className="w-full sm:w-auto px-8 py-4 bg-navy hover:bg-navy-light active:scale-95 text-ivory font-extrabold text-base rounded-2xl shadow-md border-2 border-amber/50 flex items-center justify-center gap-2.5 transition-all focus:ring-4 focus:ring-amber"
                    aria-label="Become a Volunteer Scribe"
                  >
                    <HeartHandshake className="w-5 h-5 text-amber" />
                    <span>Become a Volunteer</span>
                  </button>
                </>
              )}
            </div>

            {/* Audio Listen for Visually Impaired */}
            <div className="pt-2 flex items-center justify-center lg:justify-start">
              <button
                onClick={() =>
                  handleSpeech(
                    isVolunteer
                      ? 'Welcome to Sahpathi Volunteer Mode. Empower a student’s exam journey by volunteering as a verified scribe. Click Register as Volunteer to set up your profile, or open your Volunteer Dashboard.'
                      : 'Welcome to Sahpathi. Every student deserves an equal chance. Find examination support through a trusted scribe network. Click Find a Scribe to enter your exam details, or click Become a Volunteer to join as a scribe.'
                  )
                }
                className="inline-flex items-center gap-2 text-xs font-bold text-teal hover:text-teal-dark underline p-1 rounded focus:ring-2 focus:ring-amber"
                aria-label="Listen to audio overview of this section"
              >
                <Volume2 className="w-4 h-4" />
                <span>Listen to Section Overview</span>
              </button>
            </div>
          </div>

          {/* Hero Illustration Artwork (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none bg-gradient-to-br from-navy to-navy-light p-6 sm:p-8 rounded-3xl border-4 border-amber shadow-2xl text-ivory">
              {/* Illustration Decorative Graphic */}
              <div className="flex justify-between items-center pb-4 border-b border-navy-surface">
                <span className="text-xs uppercase tracking-wider font-bold text-amber">
                  Examination Room In Action
                </span>
                <span className="bg-green-500/20 text-green-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-green-400">
                  +20m/hr Compensatory Time
                </span>
              </div>

              {/* Graphic Representation */}
              <div className="my-6 space-y-4">
                <div className="bg-navy-surface p-4 rounded-2xl border border-navy-light flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full bg-teal text-ivory flex items-center justify-center font-bold text-xl border-2 border-amber shrink-0">
                    🎓
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-amber font-bold uppercase">Candidate Dictating</p>
                    <p className="text-sm font-bold text-white">Rahul Verma</p>
                    <p className="text-xs text-gray-300">CBSE Class 12 • Physics Exam</p>
                  </div>
                </div>

                <div className="flex justify-center -my-2 relative z-10">
                  <div className="bg-amber text-navy px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 shadow-md">
                    <span>Synchronous Scribing</span> ✍️
                  </div>
                </div>

                <div className="bg-navy-surface p-4 rounded-2xl border border-navy-light flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full bg-ivory text-navy flex items-center justify-center font-bold text-xl border-2 border-amber shrink-0">
                    ✍️
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-teal font-bold uppercase">Verified Scribe Writing</p>
                    <p className="text-sm font-bold text-white">Aarav Sharma</p>
                    <p className="text-xs text-gray-300">Fast & Legible Handwriting (36 wpm)</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-navy-surface flex items-center justify-between text-xs text-gray-300">
                <span className="flex items-center gap-1 text-green-400 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> Identity Authenticated
                </span>
                <span className="text-amber font-semibold">Form-I Undertaking Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE PLATFORM METRICS */}
      <section
        aria-label="Sahpathi Impact Metrics"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="bg-white rounded-2xl border-2 border-ivory-border shadow-md p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-navy">1,420+</p>
            <p className="text-xs sm:text-sm font-bold text-teal">Verified Scribe Volunteers</p>
            <p className="text-[11px] text-gray-500">Government ID & Degree Checked</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-navy">3,850+</p>
            <p className="text-xs sm:text-sm font-bold text-teal">Examinations Supported</p>
            <p className="text-[11px] text-gray-500">Boards, UPSC, University & Banking</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-navy">98.4%</p>
            <p className="text-xs sm:text-sm font-bold text-teal">Successful Match Rate</p>
            <p className="text-[11px] text-gray-500">Subject-matched & timely arrival</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-navy">45+</p>
            <p className="text-xs sm:text-sm font-bold text-teal">Cities & Exam Zones</p>
            <p className="text-[11px] text-gray-500">Across Delhi NCR, Mumbai, Kolkata, etc.</p>
          </div>
        </div>
      </section>

      {/* HOW SAHPATHI WORKS (Section 10.1 Screen 01 & Section 8) */}
      <section
        aria-labelledby="how-it-works-heading"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-extrabold text-teal uppercase tracking-widest bg-teal-soft px-3 py-1 rounded-full">
            {isVolunteer ? 'Volunteer 3-Step Journey' : 'Simple 3-Step Process'}
          </span>
          <h2 id="how-it-works-heading" className="text-3xl sm:text-4xl font-extrabold text-navy">
            {isVolunteer ? 'How Volunteering Works' : 'How Sahpathi Works'}
          </h2>
          <p className="text-sm sm:text-base text-gray-700">
            {isVolunteer
              ? 'Step up as a verified exam scribe in three clear steps and help visually impaired students succeed.'
              : 'Connecting students and scribes through a transparent, verified, and structured digital platform.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-2xl border-2 border-ivory-border shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-12 h-12 rounded-2xl bg-navy text-amber flex items-center justify-center font-extrabold text-xl mb-4">
              1
            </div>
            <h3 className="text-lg font-bold text-navy mb-2">
              {isVolunteer ? 'Create Profile & Verify ID' : 'Register & Enter Exam Details'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              {isVolunteer
                ? 'Share your academic qualifications, subject strengths, spoken languages, preferred exam cities, and weekend or weekday availability.'
                : 'Enter your examination date, time, subject stream, examination centre, and specific requirements like diagram drawing or formula dictation.'}
            </p>
            <ul className="text-xs text-gray-700 space-y-1 font-medium">
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'Quick Aadhaar / College ID check' : 'CBSE, UPSC & University formats'}
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'Set your own schedule & radius' : 'Language & gender preference'}
              </li>
            </ul>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-6 rounded-2xl border-2 border-teal shadow-md relative">
            <div className="w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center font-extrabold text-xl mb-4">
              2
            </div>
            <h3 className="text-lg font-bold text-navy mb-2">
              {isVolunteer ? 'Accept Matching Exam Requests' : 'Get Matched with Verified Scribes'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              {isVolunteer
                ? 'Receive instant notifications for nearby exams matching your subjects. Review exam guidelines and confirm availability in one click.'
                : 'Browse qualified volunteers matching your academic subject, language, and examination centre location. Listen to audio introductions.'}
            </p>
            <ul className="text-xs text-gray-700 space-y-1 font-medium">
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'Subject-matched assignments' : 'Identity & Degree Verified'}
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'Pre-exam chat with student' : 'Scribe Ethics Code of Conduct'}
              </li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-6 rounded-2xl border-2 border-ivory-border shadow-sm hover:shadow-md transition-shadow relative">
            <div className="w-12 h-12 rounded-2xl bg-amber text-navy flex items-center justify-center font-extrabold text-xl mb-4">
              3
            </div>
            <h3 className="text-lg font-bold text-navy mb-2">
              {isVolunteer ? 'Assist & Earn Impact Certificate' : 'Appear for Exam with Confidence'}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              {isVolunteer
                ? 'Arrive at the exam hall with your pre-filled Form-I undertaking, write faithfully for the student, and receive verified volunteer hours.'
                : 'Coordinate meeting point beforehand via pre-exam chat, generate official Scribe Undertaking Forms, and write your paper with peace of mind.'}
            </p>
            <ul className="text-xs text-gray-700 space-y-1 font-medium">
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'Official Volunteer Certificate' : 'Compensatory time guidelines'}
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-teal" />{' '}
                {isVolunteer ? 'NSS / College credit ready' : 'Standby emergency backup'}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CORE PROBLEMS SOLVED (Section 2 of Brief) */}
      <section
        aria-labelledby="problems-solved-heading"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="bg-navy text-ivory rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 border-4 border-amber shadow-xl">
          <div className="max-w-3xl mb-8 space-y-2">
            <span className="text-xs uppercase font-extrabold text-amber tracking-widest">
              Why Sahpathi is Essential
            </span>
            <h2 id="problems-solved-heading" className="text-2xl sm:text-4xl font-extrabold text-ivory">
              Transforming Examination Support for 3+ Million Visually Impaired Students
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="bg-navy-surface p-5 rounded-2xl border border-navy-light space-y-2">
              <h3 className="text-base font-bold text-amber flex items-center gap-2">
                ❌ The Traditional Struggle
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Students had to beg friends or distant relatives, often encountering last-minute cancellations, illegible handwriting, or scribes unfamiliar with technical notations (e.g. Physics diagrams or Accountancy ledgers).
              </p>
            </div>

            <div className="bg-navy-surface p-5 rounded-2xl border border-navy-light space-y-2">
              <h3 className="text-base font-bold text-green-400 flex items-center gap-2">
                ✅ The Sahpathi Solution
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                A verified digital pool matched by subject domain, language fluency, and geographic proximity. Advance bookings, instant Form-I generation, and verified writing speed remove all anxiety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES & TESTIMONIALS (Section 4.1 & 12) */}
      <section
        aria-labelledby="stories-heading"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold text-teal uppercase tracking-widest bg-teal-soft px-3 py-1 rounded-full">
            Real Impact
          </span>
          <h2 id="stories-heading" className="text-3xl font-extrabold text-navy">
            Voices of Independence & Achievement
          </h2>
          <p className="text-sm text-gray-700">
            Hear how Sahpathi helped candidates turn examination dreams into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUCCESS_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-white p-6 rounded-2xl border-2 border-ivory-border shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={story.image}
                    alt={story.studentName}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber"
                  />
                  <div>
                    <h3 className="font-bold text-navy text-sm">{story.studentName}</h3>
                    <p className="text-xs text-teal font-semibold">{story.role}</p>
                    <p className="text-[11px] text-gray-500">{story.exam}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                  "{story.story}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory-border flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-600">
                  Scribe: <strong>{story.scribeName}</strong>
                </span>
                <button
                  onClick={() => handleSpeech(`${story.studentName}, ${story.role}. ${story.story}`)}
                  className="text-teal hover:text-teal-dark p-1.5 rounded-lg hover:bg-teal-soft"
                  title="Listen to story"
                  aria-label={`Listen to ${story.studentName}'s story`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXAM DAY COMPANION MODE */}
      <section
        aria-labelledby="companion-mode-heading"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-teal shadow-md p-5 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-ivory-border pb-5">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-teal bg-teal-soft px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Exam Day Companion Mode
              </span>
              <h2 id="companion-mode-heading" className="text-2xl sm:text-3xl font-extrabold text-navy">
                Safer, Stress-Free Examination Day
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-2xl">
                Make exam day safer and less stressful with coordinated check-ins, backup support, and timely updates.
              </p>
            </div>

            <button
              onClick={() => navigateTo('exam-day')}
              className="w-full md:w-auto px-6 py-3 min-h-[46px] bg-navy hover:bg-navy-light text-ivory font-extrabold text-xs sm:text-sm rounded-xl shadow flex items-center justify-center gap-2 shrink-0 transition-all"
            >
              <span>Open Exam Day Companion</span>
              <ArrowRight className="w-4 h-4 text-amber" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-ivory-light p-5 rounded-2xl border border-ivory-border space-y-2">
              <div className="w-10 h-10 rounded-xl bg-teal text-white flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy">Live Check-In & Backup Scribe Pool</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Two hours before the exam, the assigned scribe receives a check-in alert. If they don’t confirm or cancel at the last minute, the system alerts verified nearby standby scribes so a backup can be found quickly.
              </p>
            </div>

            <div className="bg-ivory-light p-5 rounded-2xl border border-ivory-border space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber text-navy flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy">Accessible Exam-Day Document Kit</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Generate a printable, accessible PDF containing the scribe declaration form, educational proof, and ID card—ready to present to exam-center invigilators.
              </p>
            </div>

            <div className="bg-ivory-light p-5 rounded-2xl border border-ivory-border space-y-2">
              <div className="w-10 h-10 rounded-xl bg-navy text-amber flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy">Guardian & Parent Updates</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                With the candidate’s permission, send optional SMS or WhatsApp updates to a parent or guardian at key milestones, such as when the student and scribe arrive at the exam center.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section
        aria-label="Take Action"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-12"
      >
        <div className="bg-teal text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 text-center space-y-5 sm:space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold max-w-2xl mx-auto">
            Ready to arrange a scribe or volunteer your knowledge?
          </h2>
          <p className="text-sm sm:text-base text-teal-soft max-w-xl mx-auto">
            Join thousands of students and volunteers breaking examination barriers across India.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => navigateTo('find-scribe')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 min-h-[48px] bg-amber hover:bg-amber-dark text-navy font-extrabold text-sm rounded-xl shadow-lg transition-transform active:scale-95"
            >
              Book Scribe for Upcoming Exam
            </button>
            <button
              onClick={() => navigateTo('volunteer-register')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 min-h-[48px] bg-navy hover:bg-navy-light text-ivory font-extrabold text-sm rounded-xl shadow-md transition-transform active:scale-95"
            >
              Sign Up as Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

