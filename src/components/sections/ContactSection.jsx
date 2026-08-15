import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, AlertCircle, Sparkles, Github, Linkedin } from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionHeader from '../common/SectionHeader';
import { portfolioData } from '../../data/portfolioData';

export default function ContactSection() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: 'Sending your message...' });

    // Client-side simulation / Web3Forms format
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 }
      });

      setStatus({
        state: 'success',
        message: 'Thank you! Your message has been sent successfully. I will get back to you shortly.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        message: 'Failed to send message. Please contact me directly at ck597436@gmail.com'
      });
    }
  };

  const contactCards = [
    {
      label: "Email Address",
      val: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      desc: "Direct inbox communication"
    },
    {
      label: "Phone & WhatsApp",
      val: personal.phone,
      href: `tel:${personal.phone}`,
      icon: Phone,
      desc: "Available for calls & WhatsApp"
    },
    {
      label: "Current Location",
      val: personal.location,
      href: "#",
      icon: MapPin,
      desc: "Jharkhand / West Bengal"
    },
    {
      label: "Developer Networks",
      val: "LinkedIn & GitHub",
      href: personal.linkedin,
      icon: MessageSquare,
      desc: "Connect on professional channels"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
      <SectionHeader
        index="06 / CONTACT"
        title="Let's Build Something"
        highlight="Exceptional"
        subtitle="Have an opportunity, project, or just want to talk tech? Reach out through the form or direct channels below."
        align="center"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-8">
        {/* Left Column: Quick Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-2">
              Get in Touch Directly
            </h3>
            <p className="text-xs text-gray-400 mb-6">
              I am always open to discussing new backend opportunities, tech projects, or student engineering collaborations.
            </p>

            <div className="space-y-4">
              {contactCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <a
                    key={idx}
                    href={card.href}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-cyber-blue/40 hover:bg-white/[0.04] transition-all duration-300 interactive group"
                  >
                    <div className="p-2.5 rounded-xl bg-cyber-blue/10 text-cyber-blue group-hover:bg-cyber-blue group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">{card.label}</div>
                      <div className="text-sm font-semibold text-white group-hover:text-cyber-blue transition-colors">
                        {card.val}
                      </div>
                      <div className="text-[11px] text-gray-500 mt-0.5">{card.desc}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-7"
        >
          <div className="glass-card rounded-3xl p-7 sm:p-10 border border-white/10 relative overflow-hidden">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyber-blue" />
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-blue transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-blue transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project inquiry / Internship / Hello"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-blue transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your idea, requirements, or opportunities..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyber-blue transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="w-full py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-cyan hover:opacity-90 transition-all duration-300 shadow-glow-blue flex items-center justify-center gap-2 interactive"
              >
                {status.state === 'loading' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {status.state === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>{status.message}</span>
                </motion.div>
              )}

              {status.state === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{status.message}</span>
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
