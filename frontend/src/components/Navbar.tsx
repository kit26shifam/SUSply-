import React, { useState, useRef, useEffect } from 'react';
import { 
  Leaf, 
  PlusCircle, 
  Search, 
  Bell, 
  User as UserIcon, 
  ShieldCheck, 
  ChevronDown, 
  Sparkles, 
  LayoutDashboard, 
  Compass, 
  HelpCircle, 
  Sliders, 
  Cpu, 
  RotateCcw,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../services/dataService';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    switchUser,
    activeTab,
    setActiveTab,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setIsAddItemOpen,
    setIsAuthModalOpen,
    setIsArchitectureModalOpen,
    resetAllData
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#39FF14]/15 bg-[#050805]/90 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => { setActiveTab('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-11 h-11 rounded-xl bg-[#111A12] border border-[#39FF14]/40 flex items-center justify-center shadow-neon group-hover:border-[#39FF14] transition-all duration-300">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#39FF14]/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              <Leaf className="w-6 h-6 text-[#39FF14] animate-pulse-slow relative z-10" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-widest text-white font-display">
                  SUS<span className="text-[#39FF14] drop-shadow-[0_0_12px_rgba(57,255,20,0.8)]">PLY</span>
                </span>
                <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/30">
                  SDG 12
                </span>
              </div>
              <p className="text-[10px] font-medium tracking-wider text-[#A0A8A0] uppercase hidden sm:block">
                Don't Waste It. Pass It On.
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'landing'
                  ? 'text-[#39FF14] bg-[#39FF14]/10 border border-[#39FF14]/30 shadow-neon-sm'
                  : 'text-[#A0A8A0] hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'explore'
                  ? 'text-[#39FF14] bg-[#39FF14]/10 border border-[#39FF14]/30 shadow-neon-sm'
                  : 'text-[#A0A8A0] hover:text-white hover:bg-white/5'
              }`}
            >
              <Compass className="w-4 h-4" />
              Explore Items
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'dashboard'
                  ? 'text-[#39FF14] bg-[#39FF14]/10 border border-[#39FF14]/30 shadow-neon-sm'
                  : 'text-[#A0A8A0] hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('how-it-works')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'how-it-works'
                  ? 'text-[#39FF14] bg-[#39FF14]/10 border border-[#39FF14]/30 shadow-neon-sm'
                  : 'text-[#A0A8A0] hover:text-white hover:bg-white/5'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => setActiveTab('sustainability')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'sustainability'
                  ? 'text-[#39FF14] bg-[#39FF14]/10 border border-[#39FF14]/30 shadow-neon-sm'
                  : 'text-[#A0A8A0] hover:text-white hover:bg-white/5'
              }`}
            >
              Sustainability
            </button>
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  activeTab === 'admin'
                    ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                    : 'text-cyan-400/80 hover:text-cyan-300 hover:bg-cyan-950/20'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Admin Portal
              </button>
            )}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Architecture Modal Trigger */}
            <button
              onClick={() => setIsArchitectureModalOpen(true)}
              title="System Architecture & API Specs"
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[#111A12] border border-[#39FF14]/20 text-[#A0A8A0] hover:text-[#39FF14] hover:border-[#39FF14]/40 transition-all"
            >
              <Cpu className="w-3.5 h-3.5 text-[#39FF14]" />
              <span>Stack Info</span>
            </button>

            {/* List an Item CTA */}
            <button
              onClick={() => setIsAddItemOpen(true)}
              className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none focus:ring-2 focus:ring-[#39FF14]/60"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#39FF14] via-[#A3FF6F] to-[#10b981] rounded-xl opacity-80 group-hover:opacity-100 blur-[2px] transition-opacity" />
              <div className="relative px-3.5 sm:px-4 py-2 rounded-xl bg-[#0B110B] text-white flex items-center gap-2 font-semibold text-xs sm:text-sm group-hover:bg-[#111A12] transition-colors">
                <PlusCircle className="w-4 h-4 text-[#39FF14] group-hover:rotate-90 transition-transform duration-300" />
                <span className="hidden sm:inline">List an Item</span>
                <span className="sm:hidden">List</span>
              </div>
            </button>

            {/* Notifications Hub */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/20 text-[#A0A8A0] hover:text-white hover:border-[#39FF14]/50 transition-all"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#39FF14] text-black font-bold text-[10px] flex items-center justify-center ring-2 ring-[#050805] animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {isNotifOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex items-center justify-between pb-3 border-b border-[#39FF14]/15 mb-3">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#39FF14]" />
                      <h4 className="font-semibold text-sm text-white">Campus Activity Feed</h4>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-[#39FF14] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-[#A0A8A0] text-center py-6">No recent notifications</p>
                    ) : (
                      notifications.slice(0, 5).map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.relatedRequestId) {
                              setActiveTab('dashboard');
                              setIsNotifOpen(false);
                            }
                          }}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                            n.read 
                              ? 'bg-[#111A12]/40 border-white/5 text-[#A0A8A0]' 
                              : 'bg-[#111A12] border-[#39FF14]/30 text-white shadow-neon-sm'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-white flex items-center gap-1.5">
                              {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" />}
                              {n.title}
                            </span>
                            <span className="text-[10px] text-[#A0A8A0]">
                              {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#A0A8A0] mt-1 leading-relaxed">
                            {n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile & Demo Switcher */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 p-1.5 pl-2 sm:pr-3 rounded-xl bg-[#111A12] border border-[#39FF14]/25 hover:border-[#39FF14]/50 transition-all"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-[#39FF14]/40"
                />
                <div className="hidden sm:block text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-white truncate max-w-[100px]">
                      {currentUser.name}
                    </span>
                    <CheckCircle2 className="w-3 h-3 text-[#39FF14]" />
                  </div>
                  <span className="text-[10px] text-[#A0A8A0] block -mt-0.5">
                    {currentUser.role === 'admin' ? 'Campus Admin' : currentUser.major.split(' ')[0]}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#A0A8A0]" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-3 w-72 rounded-2xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl p-4 z-50">
                  <div className="flex items-center gap-3 pb-3 border-b border-[#39FF14]/15">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#39FF14]"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-sm text-white">{currentUser.name}</h4>
                        <span className="px-1.5 py-0.2 rounded text-[9px] bg-[#39FF14]/15 text-[#39FF14] font-semibold">
                          Verified .edu
                        </span>
                      </div>
                      <p className="text-xs text-[#A0A8A0] truncate max-w-[170px]">{currentUser.email}</p>
                      <p className="text-[10px] text-[#39FF14] mt-0.5">
                        {currentUser.ecoPoints} Eco-Points • ⭐ {currentUser.trustScore}
                      </p>
                    </div>
                  </div>

                  {/* Switch Demo Accounts */}
                  <div className="mt-3">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#A0A8A0] block mb-2">
                      Switch Demo Profile:
                    </label>
                    <div className="space-y-1.5">
                      {DEMO_USERS.map(user => (
                        <button
                          key={user.id}
                          onClick={() => {
                            switchUser(user.id);
                            setIsUserMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2 rounded-lg text-xs transition-all ${
                            user.id === currentUser.id
                              ? 'bg-[#39FF14]/15 border border-[#39FF14]/40 text-white font-medium'
                              : 'hover:bg-[#111A12] text-[#A0A8A0] hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#39FF14]" />
                            <span className="truncate">{user.name}</span>
                          </div>
                          <span className="text-[10px] opacity-75 uppercase">
                            {user.role === 'admin' ? 'Admin' : user.major.slice(0, 10)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#39FF14]/15 flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setActiveTab('dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg text-xs text-white hover:bg-[#111A12] flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#39FF14]" />
                      My Student Dashboard
                    </button>
                    <button
                      onClick={() => {
                        resetAllData();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-2 py-1.5 rounded-lg text-xs text-amber-400 hover:bg-amber-950/20 flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset Demo Data
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#111A12] border border-[#39FF14]/20 text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#39FF14]/15 space-y-2 animate-in slide-in-from-top duration-200">
            <button
              onClick={() => { setActiveTab('landing'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                activeTab === 'landing' ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => { setActiveTab('explore'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                activeTab === 'explore' ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white'
              }`}
            >
              <Compass className="w-4 h-4 text-[#39FF14]" />
              Explore Items
            </button>
            <button
              onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                activeTab === 'dashboard' ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-[#39FF14]" />
              Student Dashboard
            </button>
            <button
              onClick={() => { setActiveTab('how-it-works'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                activeTab === 'how-it-works' ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => { setActiveTab('sustainability'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                activeTab === 'sustainability' ? 'bg-[#39FF14]/15 text-[#39FF14]' : 'text-white'
              }`}
            >
              Sustainability & SDG 12
            </button>
            {currentUser.role === 'admin' && (
              <button
                onClick={() => { setActiveTab('admin'); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-cyan-400 bg-cyan-950/30"
              >
                Admin Moderation
              </button>
            )}
          </div>
        )}

      </div>
    </header>
  );
};
