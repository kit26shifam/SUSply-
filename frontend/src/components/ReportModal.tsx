import React, { useState } from 'react';
import { X, Flag, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ReportModal: React.FC = () => {
  const { 
    isReportModalOpen, 
    setIsReportModalOpen, 
    itemToReport, 
    setItemToReport, 
    reportItem 
  } = useApp();

  const [reason, setReason] = useState<'Misleading Condition' | 'Commercial Reseller' | 'Prohibited / Inappropriate' | 'Unresponsive Owner' | 'Other'>('Misleading Condition');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isReportModalOpen || !itemToReport) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reportItem(itemToReport.id, reason, details || 'Reported by student moderation review');
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setDetails('');
    setItemToReport(null);
    setIsReportModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-md rounded-3xl bg-[#0B110B] border border-rose-500/40 shadow-2xl p-6 sm:p-8">
        
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2.5 pb-4 border-b border-rose-500/20">
              <div className="w-10 h-10 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-center justify-center text-rose-400">
                <Flag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">Report Listing</h3>
                <p className="text-xs text-[#A0A8A0]">Submit for campus moderator review</p>
              </div>
            </div>

            <div className="mt-3 p-3 rounded-xl bg-[#111A12] text-xs text-white">
              <span className="text-[#A0A8A0]">Item: </span>
              <strong className="text-white">{itemToReport.title}</strong>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                  Reason for reporting *
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border border-rose-500/30 text-white text-xs sm:text-sm focus:outline-none"
                >
                  <option value="Misleading Condition">Misleading Condition or Photo</option>
                  <option value="Commercial Reseller">Commercial Reseller / Scalper</option>
                  <option value="Prohibited / Inappropriate">Prohibited or Inappropriate Item</option>
                  <option value="Unresponsive Owner">Repeatedly Unresponsive Owner</option>
                  <option value="Other">Other Community Violation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                  Details / Evidence
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Provide context for our campus sustainability moderation team..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-rose-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm transition-all"
                >
                  Submit Report to Moderation
                </button>
              </div>

            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#39FF14] mx-auto" />
            <h4 className="text-lg font-bold text-white">Report Submitted</h4>
            <p className="text-xs text-[#A0A8A0]">
              Thank you for keeping SUSPLY safe and trustworthy for our campus community.
            </p>
            <button
              onClick={handleClose}
              className="mt-3 px-5 py-2 rounded-xl bg-[#111A12] border border-white/20 text-white text-xs"
            >
              Close
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
