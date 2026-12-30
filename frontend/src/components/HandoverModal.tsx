import React, { useState } from 'react';
import { 
  X, 
  KeyRound, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Leaf, 
  DollarSign, 
  MapPin, 
  Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HandoverModal: React.FC = () => {
  const { 
    isHandoverModalOpen, 
    setIsHandoverModalOpen, 
    activeHandoverRequest, 
    verifyHandoverPin 
  } = useApp();

  const [pinInput, setPinInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [successInfo, setSuccessInfo] = useState('');

  if (!isHandoverModalOpen || !activeHandoverRequest) return null;

  const req = activeHandoverRequest;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (pinInput.trim().length !== 4) {
      setErrorMessage('Please enter the complete 4-digit Handover PIN');
      return;
    }

    const res = verifyHandoverPin(req.id, pinInput);
    if (res.success) {
      setIsSuccess(true);
      setSuccessInfo(res.message);
    } else {
      setErrorMessage(res.message);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setPinInput('');
    setErrorMessage('');
    setIsHandoverModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-md rounded-3xl bg-[#0B110B] border border-[#39FF14]/40 shadow-neon p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div>
            
            <div className="text-center pb-4 border-b border-[#39FF14]/15">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#111A12] border border-[#39FF14] flex items-center justify-center text-[#39FF14] mb-2 shadow-neon-sm">
                <KeyRound className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-white font-display">Verify Handover PIN</h2>
              <p className="text-xs text-[#A0A8A0] mt-0.5">
                Physical in-person exchange confirmation
              </p>
            </div>

            {/* Meetup Information Card */}
            <div className="mt-4 p-3.5 rounded-2xl bg-[#111A12] border border-white/10 space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src={req.itemImage}
                  alt={req.itemTitle}
                  className="w-12 h-12 rounded-xl object-cover ring-1 ring-[#39FF14]/30"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-white truncate">{req.itemTitle}</h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#A0A8A0] mt-0.5">
                    <span>Requester: <strong className="text-[#39FF14]">{req.requesterName}</strong></span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-xs text-[#A0A8A0]">
                <MapPin className="w-3.5 h-3.5 text-[#39FF14] shrink-0" />
                <span className="truncate">{req.pickupLocation}</span>
              </div>
            </div>

            {/* Test Simulation Helper Pill */}
            <div className="mt-3 p-2.5 rounded-xl bg-[#111A12]/60 border border-[#39FF14]/20 flex items-center justify-between text-xs">
              <span className="text-[11px] text-[#A0A8A0]">Demo Requester PIN:</span>
              <button
                type="button"
                onClick={() => setPinInput(req.handoverPin)}
                className="px-2 py-0.5 rounded font-mono text-xs font-bold bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/40 hover:bg-[#39FF14]/30 transition-colors"
                title="Click to auto-fill for testing"
              >
                Auto-fill: {req.handoverPin}
              </button>
            </div>

            <form onSubmit={handleVerify} className="mt-5 space-y-4">
              
              <div>
                <label className="block text-center text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-2">
                  Enter 4-Digit PIN provided by Requester:
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="• • • •"
                  className="w-full text-center text-3xl font-mono font-black tracking-[0.5em] py-3 rounded-2xl bg-[#111A12] border-2 border-[#39FF14]/40 text-[#39FF14] focus:outline-none focus:border-[#39FF14] shadow-neon-sm"
                  autoFocus
                />
              </div>

              {errorMessage && (
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Handover & Finalize</span>
              </button>

            </form>

          </div>
        ) : (
          /* Handover Success Celebration */
          <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#39FF14]/20 border border-[#39FF14] flex items-center justify-center text-[#39FF14] shadow-neon">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>

            <h3 className="text-2xl font-black text-white font-display">
              Handover Verified!
            </h3>

            <p className="text-sm text-[#A0A8A0] leading-relaxed">
              Item status updated to <strong className="text-[#39FF14]">HANDED OVER</strong>. 
              The circular exchange is registered in campus sustainability records.
            </p>

            <div className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#A3FF6F] font-mono font-bold">
                <span className="flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-[#39FF14]" />
                  Carbon Averted:
                </span>
                <span>+7.8 kg CO₂e</span>
              </div>
              <div className="flex items-center justify-between text-white font-mono font-bold">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#39FF14]" />
                  Student Money Saved:
                </span>
                <span>~${req.itemPrice || 35}</span>
              </div>
              <div className="flex items-center justify-between text-cyan-300 font-mono">
                <span>Eco-Points Awarded:</span>
                <span>+60 pts</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="w-full py-3 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon"
            >
              Done & Return to Dashboard
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
