import React, { useState } from 'react';
import { HelpCircle, MessageSquare, BookOpen, ChevronDown, ChevronUp, CheckCircle, Send } from 'lucide-react';

const HelpCenter = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setEmail('');
    setName('');
    setMessage('');
  };

  const faqs = [
    { 
      q: 'How to earn eco points?', 
      a: 'You can earn points by logging sustainable actions like planting trees (100 pts), recycling (50 pts), saving energy (30 pts), or using public transport (40 pts). Each action contributes to your total score.' 
    },
    { 
      q: 'How to verify eco actions?', 
      a: 'When logging an action, you can upload a photo as evidence. Our system (or community moderators) verifies these photos to ensure the action was completed. Verified actions carry more weight in rankings.' 
    },
    { 
      q: 'How to redeem rewards?', 
      a: 'Once you accumulate enough Eco Points, visit the Rewards page. Choose a reward like an "Eco Bag" or "Tree Certificate" and click "Redeem". Your points will be deducted automatically.' 
    },
    {
      q: 'Can I log multiple actions per day?',
      a: 'Yes! There is no limit to how many eco-friendly actions you can log. We encourage you to make sustainability a daily habit.'
    }
  ];

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-primary-900 tracking-tight flex items-center gap-3">
          <HelpCircle size={40} className="text-primary-600" /> Help Center
        </h1>
        <p className="text-primary-700/70 font-medium text-lg mt-1 ml-1">Support, guides, and frequently asked questions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
        {/* FAQ Section */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
            <h2 className="text-2xl font-black text-primary-900 mb-8 flex items-center gap-3">
              <MessageSquare size={24} className="text-primary-500" /> Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className={`border border-primary-50 rounded-2xl overflow-hidden transition-all ${openFaq === i ? 'bg-primary-50/30 ring-2 ring-primary-500/20' : 'bg-white hover:bg-primary-50/20'}`}>
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left group"
                  >
                    <span className="font-bold text-primary-950 group-hover:text-primary-600 transition-colors">{f.q}</span>
                    {openFaq === i ? <ChevronUp size={20} className="text-primary-500" /> : <ChevronDown size={20} className="text-primary-300" />}
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 animate-in slide-in-from-top-2 duration-300">
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">{f.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* User Guide Card */}
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-10 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
              <BookOpen size={240} />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                <BookOpen size={32} /> User Guide
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black shrink-0">1</div>
                    <p className="text-sm font-medium leading-relaxed">Sign in and complete your profile to start your journey.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black shrink-0">2</div>
                    <p className="text-sm font-medium leading-relaxed">Log your daily eco-actions with photos for verification.</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black shrink-0">3</div>
                    <p className="text-sm font-medium leading-relaxed">Earn Eco Points and track your ranking on the global leaderboard.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-black shrink-0">4</div>
                    <p className="text-sm font-medium leading-relaxed">Redeem your hard-earned points for exclusive rewards.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50 h-fit">
          <h2 className="text-2xl font-black text-primary-900 mb-8 flex items-center gap-3">
            <Send size={24} className="text-primary-500" /> Contact Support
          </h2>
          {sent ? (
            <div className="p-6 rounded-3xl bg-green-50 text-green-700 border border-green-100 flex flex-col items-center text-center animate-in zoom-in duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle size={24} />
              </div>
              <p className="font-black text-lg">Message Sent!</p>
              <p className="text-sm mt-1 font-medium">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                  placeholder="Enter your name"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Message</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary-700 transition-all transform hover:-translate-y-1 shadow-lg shadow-primary-100"
              >
                Send Message
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default HelpCenter;

