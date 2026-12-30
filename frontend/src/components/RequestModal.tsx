import React, { useState } from 'react';
import { 
  X, 
  Send, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  Leaf
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RequestModal: React.FC = () => {
  const { 
    selectedItemForRequest, 
    setSelectedItemForRequest, 
    submitRequest, 
    currentUser,
    setActiveTab 
  } = useApp();

  const [message, setMessage] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Tomorrow during lunch (12:30 PM – 1:30 PM)');
  const [agreeToGuidelines, setAgreeToGuidelines] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!selectedItemForRequest) return null;

  const item = selectedItemForRequest;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeToGuidelines) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const ok = submitRequest(
        item.id,
        message || `Hi ${item.ownerName.split(' ')[0]}! I would love to reuse this item for my classes this semester.`,
        preferredSlot
      );
      setIsSubmitting(false);
      if (ok) {
        setSubmitted(true);
      }
    }, 400);
  };

  const handleClose = () => {
    setSubmitted(false);
    setMessage('');
    setSelectedItemForRequest(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl overflow-hidden my-8 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            
            <div className="pb-4 border-b border-[#39FF14]/15">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30 font-semibold">
                CAMPUS REUSE REQUEST
              </span>
              <h2 className="text-xl font-bold text-white font-display mt-1">Request This Item</h2>
              <p className="text-xs text-[#A0A8A0]">Connect directly with verified campus owner</p>
            </div>

            {/* Target Item Mini Card */}
            <div className="mt-4 p-3.5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 flex items-center gap-3">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-14 h-14 rounded-xl object-cover ring-1 ring-[#39FF14]/30 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-mono text-[#A3FF6F] uppercase">{item.category}</span>
                <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[#A0A8A0]">
                  <span>Owner: <strong className="text-white">{item.ownerName.split(' ')[0]}</strong></span>
                  <span>•</span>
                  <span className="text-[#39FF14] font-semibold">
                    {item.listingType === 'Donate' ? 'Free Gift' : item.listingType === 'Exchange' ? 'Exchange' : `$${item.price}`}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              
              {/* Pickup Slot */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                  Suggested Pickup Time Slot *
                </label>
                <select
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
                >
                  <option value="Tomorrow during lunch (12:30 PM – 1:30 PM)">Tomorrow during lunch (12:30 PM – 1:30 PM)</option>
                  <option value="Tomorrow afternoon (3:30 PM – 4:30 PM)">Tomorrow afternoon (3:30 PM – 4:30 PM)</option>
                  <option value="Wednesday morning before lectures (9:00 AM – 10:00 AM)">Wednesday morning before lectures (9:00 AM – 10:00 AM)</option>
                  <option value="Friday afternoon (2:00 PM – 3:30 PM)">Friday afternoon (2:00 PM – 3:30 PM)</option>
                  <option value="Weekend study hours at Library">Weekend study hours at Library</option>
                </select>
              </div>

              {/* Handover Spot Info */}
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111A12]/60 border border-white/5 text-xs text-[#A0A8A0]">
                <MapPin className="w-4 h-4 text-[#39FF14] shrink-0" />
                <span>Pickup designated at: <strong className="text-white">{item.pickupLocation}</strong></span>
              </div>

              {/* Note to Owner */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                  Note to Owner (Optional)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Hi ${item.ownerName.split(' ')[0]}, I'm currently enrolled in this subject and would really appreciate this!`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/25 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
                />
              </div>

              {/* Secure Campus Privacy Notice */}
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-[11px] text-[#A0A8A0] flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-[#39FF14] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Privacy Protected:</strong> Your phone number and personal info remain confidential. Upon acceptance, a 4-digit Handover PIN will be generated for contactless in-person handover.
                </p>
              </div>

              {/* Guidelines Checkbox */}
              <label className="flex items-center gap-2 text-xs text-[#A0A8A0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeToGuidelines}
                  onChange={(e) => setAgreeToGuidelines(e.target.checked)}
                  className="rounded border-[#39FF14]/40 text-[#39FF14] bg-[#111A12] w-4 h-4"
                />
                <span>I agree to campus safety protocols and punctual meetup.</span>
              </label>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || !agreeToGuidelines}
                  className="w-full py-3 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting Request...' : 'Send Reuse Request'}</span>
                </button>
              </div>

            </form>

          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#39FF14]/20 border border-[#39FF14] flex items-center justify-center text-[#39FF14] shadow-neon">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <h3 className="text-2xl font-bold text-white font-display">
              Request Sent to {item.ownerName}!
            </h3>

            <p className="text-sm text-[#A0A8A0] max-w-sm mx-auto leading-relaxed">
              We notified the owner. Once they accept your timing, you'll receive your unique 4-digit Handover Verification PIN in your dashboard.
            </p>

            <div className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/25 text-xs text-left max-w-sm mx-auto space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#A0A8A0]">Item:</span>
                <span className="font-semibold text-white">{item.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A0A8A0]">Campus Location:</span>
                <span className="font-semibold text-white">{item.pickupLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A0A8A0]">Status:</span>
                <span className="font-mono text-[#39FF14] font-bold">REQUESTED (Pending Owner)</span>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  handleClose();
                  setActiveTab('dashboard');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#39FF14] text-black font-bold text-xs hover:bg-[#A3FF6F]"
              >
                Track in Dashboard
              </button>
              <button
                onClick={handleClose}
                className="px-4 py-2.5 rounded-xl bg-[#111A12] border border-white/10 text-white text-xs"
              >
                Close
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
