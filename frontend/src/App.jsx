import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  Volume2,
  Hand,
  MessageSquare,
  ArrowRight,
  Coffee,
  Briefcase,
  Stethoscope,
  CreditCard,
  Building2,
  GraduationCap,
  Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CountUp = ({ end, duration = 1.6, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const { current: start } = useRef(performance.now());

  useEffect(() => {
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, duration, start]);

  return (
    <span>
      {prefix}
      {suffix === '%' || suffix === 's' ? end : count.toLocaleString()}
      {suffix}
    </span>
  );
};

const accentColors = [
  { name: 'sage', value: '#C8D5B9', light: '#E8EFE3' },
  { name: 'lavender', value: '#D4C5E2', light: '#EEEBF5' },
  { name: 'rose', value: '#F4D7DA', light: '#FBF0F1' },
  { name: 'peach', value: '#FADEC9', light: '#FDF3EB' },
  { name: 'sky', value: '#D1E3F0', light: '#ECF4FA' },
  { name: 'coral', value: '#FF9B82', light: '#FFE5DF' },
];

const stats = [
  { value: 151000, label: 'BSL Users', detail: 'Fluent British Sign Language users in the UK (BDA, 2024)', accent: 'sage', cols: 5, rows: 2, badge: 'Verified • BDA 2024' },
  { value: 11, suffix: 'M', label: 'Deaf/HoH People', detail: 'Total deaf and hard of hearing population (RNID, 2024)', accent: 'lavender', cols: 4, rows: 1 },
  { value: 249, suffix: 'B', label: 'Spending Power', detail: 'Combined purchasing power (Purple Pound Report, 2023)', accent: 'rose', cols: 3, rows: 1 },
  { value: 2, suffix: '%', label: 'Business Access', detail: 'UK businesses offering BSL support (estimated)', accent: 'peach', cols: 7, rows: 1, icon: '🏢' },
  { value: 40, suffix: '-60', unit: '/hour', label: 'Interpreter Cost', detail: 'Average BSL interpreter rates (NRCPD)', accent: 'sky', cols: 5, rows: 1 },
  { value: 0.8, suffix: 's', label: 'Translation Time', detail: 'Our average real-time translation speed', accent: 'coral', cols: 6, rows: 1 },
];

const industries = [
  {
    title: 'Retail & Hospitality',
    description: 'Orders, check-ins, and table service become effortless for BSL users.',
    icon: Coffee,
    accent: 'peach',
    span: 'md:col-span-2',
  },
  {
    title: 'Healthcare',
    description: 'Instant triage and consultations without waiting for interpreters.',
    icon: Stethoscope,
    accent: 'sage',
  },
  {
    title: 'Financial Services',
    description: 'Accessible banking, insurance, and advisory sessions in-branch.',
    icon: CreditCard,
    accent: 'sky',
  },
  {
    title: 'Public Services',
    description: 'Council offices, libraries, and transport hubs that feel welcoming.',
    icon: Building2,
    accent: 'lavender',
    span: 'md:col-span-2',
  },
  {
    title: 'Education',
    description: 'Campus life, lectures, and events that are instantly inclusive.',
    icon: GraduationCap,
    accent: 'rose',
  },
  {
    title: 'Employment',
    description: 'Interviews, onboarding, and daily meetings without barriers.',
    icon: Briefcase,
    accent: 'coral',
  },
];

const steps = [
  { title: 'Detection', detail: 'Hands tracked in real-time at 30fps', icon: Hand },
  { title: 'Translation', detail: 'Sign → text within 0.8s', icon: MessageSquare },
  { title: 'Voice', detail: 'Friendly voice output with ripples', icon: Volume2 },
];

const profiles = [
  {
    name: 'Daniel',
    age: 30,
    location: 'Bristol',
    role: 'Software Developer',
    thought: 'Can I just order a latte without typing it out?',
    ring: '#C8D5B9',
    bubble: '#E8EFE3',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel&backgroundColor=C8D5B9',
    badge: 'BSL User',
    challenges: [
      { icon: '🏢', title: 'At Work', desc: 'Team meetings happen without me. Transcripts come hours later.' },
      { icon: '☕', title: 'Coffee Shops', desc: 'I type my order while everyone else speaks. It takes 3x longer.' },
      { icon: '🏥', title: 'Healthcare', desc: 'Emergency situations are terrifying. No time to find an interpreter.' },
    ],
  },
  {
    name: 'Sarah',
    age: 45,
    location: 'Manchester',
    role: 'Retail Manager',
    thought: 'Team briefings move fast — keep me in the loop.',
    ring: '#D4C5E2',
    bubble: '#EEEBF5',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah&backgroundColor=D4C5E2',
    badge: 'Retail Leader',
    challenges: [
      { icon: '🛍️', title: 'Customer Service', desc: 'Complaints I can’t respond to in real time.' },
      { icon: '📢', title: 'Staff Briefings', desc: 'Miss crucial info that everyone else hears instantly.' },
      { icon: '📞', title: 'Phone Calls', desc: 'Need everything in writing or sign — slows me down.' },
    ],
  },
  {
    name: 'James',
    age: 22,
    location: 'London',
    role: 'Student',
    thought: 'No interpreter on campus? Gesture has me covered.',
    ring: '#D1E3F0',
    bubble: '#ECF4FA',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James&backgroundColor=D1E3F0',
    badge: 'Student',
    challenges: [
      { icon: '📚', title: 'Lectures', desc: 'Lectures with no interpreter become guesswork.' },
      { icon: '🎉', title: 'Social', desc: 'Events are tough to navigate without support.' },
      { icon: '💼', title: 'Interviews', desc: 'Interviews feel awkward without natural communication.' },
    ],
  },
];

const FloatingBlob = ({ delay = 0, gradient }) => (
  <motion.div
    className="absolute inset-0 opacity-30"
    style={{ background: gradient }}
    animate={{ scale: [1, 1.08, 1], rotate: [0, 6, -4, 0] }}
    transition={{ duration: 10, repeat: Infinity, delay }}
  />
);

const GestureProApp = () => {
  const [isDetecting, setIsDetecting] = useState(true);
  const [detectedSign, setDetectedSign] = useState("I'd like a coffee, please.");
  const [confidence, setConfidence] = useState(0.92);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeProfile, setActiveProfile] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const detectionIntervalRef = useRef(null);

  const phrases = [
    { text: "I'd like a coffee, please.", conf: 0.92 },
    { text: 'Where are the washrooms?', conf: 0.88 },
    { text: 'Can we start the meeting?', conf: 0.9 },
    { text: 'Thank you for your help!', conf: 0.94 },
  ];

  const triggerPhrase = () => {
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    setDetectedSign(phrase.text);
    setConfidence(phrase.conf);
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 1500);
  };

  useEffect(() => {
    if (!isDetecting) return;
    triggerPhrase();
    detectionIntervalRef.current = setInterval(() => {
      const phrase = phrases[Math.floor(Math.random() * phrases.length)];
      setDetectedSign(phrase.text);
      setConfidence(phrase.conf);
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 1500);
    }, 3600);
    return () => clearInterval(detectionIntervalRef.current);
  }, [isDetecting]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDetect = () => {
    if (isDetecting) {
      setIsDetecting(false);
      setIsPlaying(false);
      clearInterval(detectionIntervalRef.current);
    } else {
      setIsDetecting(true);
      triggerPhrase();
    }
  };

  const currentProfile = profiles[activeProfile];

  const particleOffsets = [
    { x: -80, y: -20 },
    { x: 40, y: -60 },
    { x: 120, y: 10 },
    { x: -30, y: -100 },
    { x: 90, y: -90 },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-hidden">
      {/* Navigation behavior */}
      <AnimatePresence>
        {!scrolled ? (
          <motion.nav
            key="top"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full z-50"
          >
            <div className="container flex justify-between items-center py-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-coral)] to-[var(--brand-peach)] flex items-center justify-center shadow-[var(--shadow-coral)]">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-2xl font-bold">Gesture</span>
              </div>
              <div className="hidden md:flex gap-12 text-lg text-[var(--text-secondary)]">
                <a href="#stories" className="hover:text-[var(--accent-orange)]">Stories</a>
                <a href="#how" className="hover:text-[var(--accent-orange)]">How it Works</a>
                <a href="#impact" className="hover:text-[var(--accent-orange)]">Impact</a>
              </div>
              <button className="bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] text-white px-6 py-3 rounded-full font-semibold shadow-[0_12px_32px_rgba(255,155,130,0.20)]">
                Try Now
              </button>
            </div>
          </motion.nav>
        ) : (
          <motion.nav
            key="floating"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-full px-8 py-3 shadow-xl flex items-center gap-8 border border-[rgba(200,213,185,0.3)]">
              <span className="font-bold">Gesture</span>
              <div className="hidden md:flex gap-6 text-sm text-[var(--text-secondary)]">
                <a href="#stories" className="hover:text-[var(--accent-orange)]">Stories</a>
                <a href="#how" className="hover:text-[var(--accent-orange)]">How it Works</a>
                <a href="#impact" className="hover:text-[var(--accent-orange)]">Impact</a>
              </div>
              <button className="bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-[0_12px_32px_rgba(255,155,130,0.20)]">
                Try Now
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section id="stories" className="relative min-h-screen bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)] overflow-hidden">
        <div className="absolute inset-0">
          {[
            { color: 'rgba(200, 213, 185, 0.15)', size: 600, delay: 0 },
            { color: 'rgba(212, 197, 226, 0.15)', size: 500, delay: 2 },
            { color: 'rgba(244, 215, 218, 0.15)', size: 550, delay: 4 },
          ].map((blob, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{ width: blob.size, height: blob.size, background: blob.color }}
              animate={{ x: ['20%', '80%', '20%'], y: ['20%', '60%', '20%'] }}
              transition={{ duration: 20 + i * 5, repeat: Infinity, ease: 'easeInOut', delay: blob.delay }}
            />
          ))}
        </div>

        <div className="relative z-10 pt-32 pb-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-gray-200">
                <span className="text-sm font-medium text-gray-700">✨ Warm, human-first communication</span>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
                Full-screen AI interpreter
                <br />
                <span className="bg-gradient-to-r from-[var(--brand-coral)] via-[var(--brand-peach)] to-[var(--brand-apricot)] bg-clip-text text-transparent">
                  for every warm interaction.
                </span>
              </h1>

              <p className="text-2xl text-[var(--text-secondary)] max-w-4xl mx-auto mb-12">
                Gesture instantly translates sign to voice with playful, premium micro-interactions that feel like a friend, not a tool.
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex items-center justify-center gap-2 text-[var(--text-secondary)]"
              >
                <Hand className="w-5 h-5 text-[var(--accent-orange)]" />
                <span className="text-sm">Watch the bubble appear as we detect signs.</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative max-w-5xl mx-auto"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-white shadow-2xl border border-gray-200">
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                      <Sparkles className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                    </motion.div>
                    <button
                      className="group bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-[0_20px_60px_rgba(255,155,130,0.4)] transition-all hover:scale-105 inline-flex items-center gap-3"
                      onClick={toggleDetect}
                    >
                      {isDetecting ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                      {isDetecting ? 'Pause live view' : 'Start live demo'}
                      <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        →
                      </motion.span>
                    </button>
                  </div>
                </div>

                {/* Live badge */}
                <div className="absolute top-6 right-6 z-20">
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[var(--live)] to-[var(--success)] rounded-full blur-xl"
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="relative bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-3 shadow-lg border border-white/60">
                      <motion.div
                        className="w-3 h-3 bg-[var(--live)] rounded-full"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <span className="font-semibold text-[var(--text-primary)]">LIVE</span>
                      <div className="text-xs text-[var(--text-secondary)]">Confidence {Math.round(confidence * 100)}%</div>
                    </div>
                  </div>
                </div>

                {/* Detection bubble */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
                      <defs>
                        <filter id="roughen">
                          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" result="noise" />
                          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" />
                        </filter>
                      </defs>
                      <circle
                        cx="50%"
                        cy="50%"
                        r="140"
                        stroke="#FF9F43"
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="8,8"
                        style={{ filter: 'url(#roughen)' }}
                      />
                    </svg>

                    {isDetecting && (
                      <div className="absolute inset-0">
                        {particleOffsets.map((pos, i) => (
                          <motion.div
                            key={i}
                            className="absolute"
                            style={{ left: `calc(50% + ${pos.x}px)`, top: `calc(50% + ${pos.y}px)` }}
                            initial={{ y: 0, opacity: 1, scale: 0 }}
                            animate={{ y: -100, opacity: 0, scale: 1, x: Math.random() * 40 - 20 }}
                            transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
                          >
                            <span role="img" aria-label="wave">👋</span>
                          </motion.div>
                        ))}
                      </div>
                    )}

                    <AnimatePresence>
                      {isDetecting && (
                        <motion.div
                          key={detectedSign}
                          className="relative bg-white rounded-3xl px-8 py-6 shadow-2xl border-2 border-[rgba(200,213,185,0.3)] max-w-2xl text-center"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        >
                          <p className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] leading-snug">{detectedSign}</p>
                          <div className="bubble-tail" />
                          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(167,222,186,0.25)] text-sm text-[var(--text-secondary)]">
                            <Volume2 className="w-4 h-4 text-[var(--success)]" />
                            Confidence {Math.round(confidence * 100)}%
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Voice ripple */}
                {isPlaying && (
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--brand-coral)] to-[var(--brand-peach)] flex items-center justify-center text-white shadow-[0_12px_32px_rgba(255,155,130,0.20)]">
                        <Volume2 className="w-6 h-6" />
                      </div>
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-0 rounded-full border-2 border-[rgba(255,155,130,0.4)]"
                          initial={{ scale: 0.8, opacity: 0.8 }}
                          animate={{ scale: 2, opacity: 0 }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Waveform */}
                {isDetecting && (
                  <div className="absolute bottom-4 left-0 right-0 flex items-end justify-center gap-1 h-16 px-8">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-2 rounded-full bg-gradient-to-t from-[var(--accent-peach)] to-[var(--accent-orange)]"
                        animate={
                          isPlaying
                            ? { height: [`${20 + Math.random() * 20}%`, `${50 + Math.random() * 30}%`, `${25 + Math.random() * 20}%`] }
                            : { height: '18%' }
                        }
                        transition={{ duration: 0.35, repeat: isPlaying ? Infinity : 0, delay: i * 0.04, ease: 'easeInOut' }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Recording controls */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <button className="bg-white/95 backdrop-blur-sm p-4 rounded-full shadow-xl hover:shadow-2xl transition-all">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                </button>
                <span className="text-sm font-medium text-gray-700 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                  Recording
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats ticker */}
      <section className="py-6 bg-[var(--bg-accent)] border-y border-[rgba(255,159,67,0.25)]">
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-10 whitespace-nowrap text-[var(--text-primary)] text-sm md:text-base px-6"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...Array(2)].map((_, loopIdx) => (
              <div className="flex items-center gap-10" key={loopIdx}>
                <span className="flex items-center gap-2 font-semibold">
                  🤝 <span className="underline decoration-[var(--accent-orange)] decoration-4 underline-offset-4">Only 2%</span> of UK businesses offer BSL support
                </span>
                <span className="flex items-center gap-2 font-semibold">
                  💷 £249B market left unheard
                </span>
                <span className="flex items-center gap-2">
                  ⏰ Interpreters cost £40-60/hour
                </span>
                <span className="flex items-center gap-2">
                  🌍 151,000 BSL users waiting for access
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Customer story full section */}
      <section className="section-block bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-secondary)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-20 items-center"
          >
            {/* Portrait */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--accent-sage)] to-[var(--accent-lavender)] relative shadow-2xl">
                <img src={currentProfile.avatar} alt={currentProfile.name} className="w-full h-full object-cover" />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-gray-700">
                  {currentProfile.badge}
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-10 -left-8 bg-white rounded-3xl p-6 shadow-2xl max-w-xs"
              >
                <p className="text-lg italic text-gray-700">
                  "{currentProfile.thought}"
                </p>
              </motion.div>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 bg-[var(--accent-sage)]/20 px-4 py-2 rounded-full mb-4">
                  <span className="text-2xl">👋</span>
                  <span className="text-sm font-medium text-gray-700">Meet our community</span>
                </div>
                <h2 className="text-5xl font-bold mb-3">Hi, I'm {currentProfile.name}</h2>
                <p className="text-xl text-gray-600 mb-6">
                  {currentProfile.age} • {currentProfile.location} • {currentProfile.role}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-800">Daily challenges I face:</h3>
                {currentProfile.challenges.map((problem, i) => (
                  <motion.div
                    key={problem.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 hover:border-[var(--accent-sage)]/30 transition-all"
                  >
                    <div className="text-3xl flex-shrink-0">{problem.icon}</div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{problem.title}</h4>
                      <p className="text-gray-600">{problem.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {profiles.map((profile, i) => (
                  <button
                    key={profile.name}
                    onClick={() => setActiveProfile(i)}
                    className={`w-3 h-3 rounded-full transition-all ${i === activeProfile ? 'w-6 bg-[var(--brand-coral)]' : 'bg-[var(--text-muted)]'}`}
                    aria-label={`Profile ${i + 1}`}
                  />
                ))}
              </div>

              <button className="flex items-center gap-3 bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all">
                <Play className="w-6 h-6" />
                Hear {currentProfile.name}'s full story
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section-block bg-[var(--surface-cream)]">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-14 items-center">
            <div className="flex-1 space-y-4">
              <div className="inline-flex px-4 py-2 rounded-full bg-[var(--surface-pearl)] border border-[rgba(212,197,226,0.5)] text-[var(--text-secondary)] text-sm">
                How Gesture feels
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Warm, familiar steps
                <span className="block text-[var(--text-secondary)]">that mirror a natural chat.</span>
              </h2>
              <p className="text-lg text-[var(--text-secondary)] max-w-xl">
                From hand detection to voice output, each micro-interaction is designed to feel delightful and human-first.
              </p>
              <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                <Sparkles className="w-5 h-5 text-[var(--brand-coral)]" />
                Organic blobs, hand-drawn circles, and friendly ripples guide the experience.
              </div>
            </div>

            <div className="flex-1 space-y-6">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  className="relative p-5 rounded-2xl glass-card border border-[rgba(255,155,130,0.2)]"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="absolute -left-3 -top-3 w-10 h-10 rounded-full bg-[var(--accent-peach)]/70 text-[var(--text-primary)] font-bold flex items-center justify-center">
                    0{idx + 1}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--bg-accent)] flex items-center justify-center text-[var(--accent-orange)]">
                      <step.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold">{step.title}</h4>
                      <p className="text-[var(--text-secondary)]">{step.detail}</p>
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <motion.div
                      className="absolute -right-2 top-1/2 -translate-y-1/2 text-[var(--accent-orange)]"
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="section-block bg-[var(--surface-white)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
              Impact that feels{' '}
              <span className="bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] bg-clip-text text-transparent">
                tangible
              </span>
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Gesture pairs premium craft with measurable outcomes. Each card highlights why warm accessibility matters.
            </p>
          </motion.div>

          <div className="grid grid-cols-12 auto-rows-[1fr] gap-6">
            {stats.map((stat, idx) => {
              const accent = accentColors.find((c) => c.name === stat.accent) || accentColors[0];
              const sizeClass = stat.cols && stat.cols >= 5 ? 'text-7xl' : 'text-6xl';
              return (
                <motion.div
                  key={stat.label}
                  className="rounded-3xl p-8 bg-white/80 backdrop-blur-xl border-t-4 shadow-xl hover:shadow-2xl transition-all flex flex-col gap-4"
                  style={{
                    borderTopColor: accent.value,
                    gridColumn: `span ${stat.cols || 4} / span ${stat.cols || 4}`,
                    gridRow: `span ${stat.rows || 1} / span ${stat.rows || 1}`,
                    background: stat.icon ? `linear-gradient(135deg, ${accent.light} 0%, rgba(255,255,255,0.9) 100%)` : 'rgba(255,255,255,0.8)',
                  }}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div className={`${sizeClass} font-bold text-[var(--text-primary)]`}>
                    {stat.suffix === 'M' || stat.suffix === 'B' ? (
                      <>
                        <CountUp end={stat.value} />
                        {stat.suffix}
                      </>
                    ) : stat.suffix === '-60' ? (
                      <>
                        {stat.value}
                        {stat.suffix}
                        {stat.unit}
                      </>
                    ) : stat.suffix ? (
                      <>
                        {stat.value}
                        {stat.suffix}
                      </>
                    ) : (
                      <CountUp end={stat.value} />
                    )}
                  </div>
                  <div className="text-2xl font-semibold text-[var(--text-primary)]">{stat.label}</div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{stat.detail}</p>
                  {stat.badge && (
                    <div className="inline-block bg-[var(--accent-sage)]/20 px-4 py-2 rounded-full text-sm font-medium text-gray-700 w-fit">
                      {stat.badge}
                    </div>
                  )}
                  {stat.icon && <div className="text-7xl opacity-10 self-end">{stat.icon}</div>}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-block bg-[var(--surface-cream)]">
        <div className="container">
          <div className="flex items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold">Built for every industry</h2>
              <p className="text-lg text-[var(--text-secondary)] mt-2">Bento-style cards with playful lifts and premium accents.</p>
            </div>
            <div className="hidden md:flex items-center gap-3 text-[var(--text-secondary)]">
              <Globe className="w-5 h-5 text-[var(--accent-orange)]" />
              Always-on accessibility, everywhere.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[1fr]">
            {industries.map((item, idx) => {
              const accent = accentColors.find((c) => c.name === item.accent) || accentColors[0];
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className={`rounded-3xl p-6 bg-white shadow-lg border border-[rgba(44,40,37,0.06)] ${item.span || ''} flex flex-col justify-between`}
                  whileHover={{ y: -8, boxShadow: '0 20px 48px rgba(44,40,37,0.12)' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: accent.light }}>
                      <Icon className="w-6 h-6" style={{ color: accent.value }} />
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-[var(--text-secondary)] mt-4 flex-1">{item.description}</p>
                  <button className="mt-6 inline-flex items-center gap-2 text-[var(--accent-orange)] font-semibold">
                    See it in action <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="section-block bg-gradient-to-b from-[var(--surface-pearl)] to-[var(--bg-primary)]">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Ready to feel heard?</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-8">
            Gesture brings warmth back to accessibility with playful visuals and premium craft.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-10 py-4 bg-gradient-to-r from-[var(--brand-coral)] to-[var(--brand-apricot)] text-white rounded-full font-semibold shadow-[0_12px_32px_rgba(255,155,130,0.20)]">
              Request Early Access
            </button>
            <button className="px-10 py-4 rounded-full border border-[rgba(44,40,37,0.1)] text-[var(--text-primary)] bg-white shadow-md">
              View Demo
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-[rgba(44,40,37,0.08)] py-8 px-6 md:px-10 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-coral)] to-[var(--brand-peach)] flex items-center justify-center shadow-[var(--shadow-coral)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[var(--text-primary)]">Gesture</span>
          </div>
          <div className="text-[var(--text-secondary)] text-sm">© 2024 Gesture. Crafted with warmth and intent.</div>
        </div>
      </footer>
    </div>
  );
};

export default GestureProApp;
