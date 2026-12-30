import { useState } from 'react';

import EmailNote from './EmailNote';
import { openEmail } from '../../lib/mail';

interface DonateModalProps {
  onClose: () => void;
}

export default function DonateModal({ onClose }: DonateModalProps) {
  // Donation details state
  const [amount, setAmount] = useState<string>('50');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  
  // Donor information state (Required for Formspree submission)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [donorEmail, setDonorEmail] = useState(''); // Donor's email
  const [phone, setPhone] = useState(''); // Optional phone

  const [opened, setOpened] = useState(false);

  const presetAmounts = ['25', '50', '100', '250', '500'];

  // Determine the final amount selected
  const selectedAmount = amount === 'custom' ? customAmount : amount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openEmail(`Donation inquiry: $${selectedAmount} ${frequency}`, [
      ['Frequency', frequency],
      ['Amount (CAD)', selectedAmount],
      ['Name', `${firstName} ${lastName}`],
      ['Email', donorEmail],
      ['Phone', phone],
    ]);
    setOpened(true);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-darkmode-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-darkmode-card border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-3xl font-display font-bold text-midnight dark:text-peach">Donation Inquiry</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition cursor-pointer"
            aria-label="Close modal"
          >
            <i className="ri-close-line text-2xl text-midnight dark:text-cream"></i>
          </button>
        </div>

          <form onSubmit={handleSubmit} className="p-6">
            
            {/* Frequency Selection */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-midnight dark:text-peach mb-3">Donation Frequency</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${
                    frequency === 'one-time'
                      ? 'bg-peach text-midnight'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-cream/70 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  One-Time
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${
                    frequency === 'monthly'
                      ? 'bg-peach text-midnight'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-cream/70 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-midnight dark:text-peach mb-3">Select Amount</label>
              <div className="grid grid-cols-3 gap-3 mb-3">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(preset);
                      setCustomAmount('');
                    }}
                    className={`py-3 px-4 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${
                      amount === preset
                        ? 'bg-peach text-midnight'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-cream/70 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setAmount('custom')}
                  className={`py-3 px-4 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${
                    amount === 'custom'
                      ? 'bg-peach text-midnight'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-cream/70 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Custom
                </button>
              </div>

              {amount === 'custom' && (
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-cream/50 font-bold">$</span>
                  <input
                    type="number"
                    min="1"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-darkmode-bg text-midnight dark:text-cream text-sm focus:outline-none focus:ring-2 focus:ring-peach"
                    required
                  />
                </div>
              )}
            </div>

            {/* Impact Message (Generic - as requested) */}
            <div className="mb-6 p-4 bg-peach/10 dark:bg-peach/5 rounded-xl text-center">
              <p className="text-sm text-gray-700 dark:text-cream/90">
                <strong className="text-midnight dark:text-peach">
                  Your donation will support youths and families in our community and beyond.
                </strong>
                <br />
                We will follow up via email to finalize the donation process.
              </p>
            </div>

            {/* Donor Information (Now Controlled and sending data) */}
            <div className="space-y-4 mb-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-midnight dark:text-peach mb-2">First Name</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-darkmode-bg text-midnight dark:text-cream text-sm focus:outline-none focus:ring-2 focus:ring-peach"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-midnight dark:text-peach mb-2">Last Name</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-darkmode-bg text-midnight dark:text-cream text-sm focus:outline-none focus:ring-2 focus:ring-peach"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-midnight dark:text-peach mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-darkmode-bg text-midnight dark:text-cream text-sm focus:outline-none focus:ring-2 focus:ring-peach"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-midnight dark:text-peach mb-2">Phone (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-darkmode-bg text-midnight dark:text-cream text-sm focus:outline-none focus:ring-2 focus:ring-peach"
                />
              </div>
            </div>

            <button type="submit" className="w-full py-4 rounded-xl font-bold transition cursor-pointer text-lg bg-peach text-midnight hover:bg-gold">
              Send Inquiry for ${selectedAmount} {frequency === 'monthly' ? '/ month' : ''}
            </button>
            {opened && <div className="mt-4"><EmailNote /></div>}

            <p className="text-xs text-gray-500 dark:text-cream/50 text-center mt-4">
              We only use this information to follow up on your donation.
            </p>
          </form>
      </div>
    </div>
  );
}