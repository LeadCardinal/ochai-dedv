
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Twitter } from 'lucide-react';

const footerGroups = [
  {
    label: 'Services',
    links: [
      { to: '/services/', label: 'Website Development' },
      { to: '/apps/', label: 'App Development' },
      { to: '/small-business-web-development-huntsville/', label: 'Small Business Web Development' },
      { to: '/ai-integration-small-business/', label: 'AI Integration' },
      { to: '/full-stack-development-small-business/', label: 'Full-Stack Development' },
    ],
  },
  {
    label: 'Explore',
    links: [
      { to: '/showcase/', label: 'Showcase' },
      { to: '/logos/', label: 'Work' },
      { to: '/performance/', label: 'Performance' },
      { to: '/the-pitch/', label: 'The Pitch' },
      { to: '/why-ochai/', label: 'Why OchAI' },
      { to: '/biography/', label: 'About Jeremy' },
      { to: '/security/', label: 'Security' },
      { to: '/contact/', label: 'Contact' },
    ],
  },
  {
    label: 'Case Studies',
    links: [
      { to: '/case-study/reallivebonsai/', label: 'reallivebonsai.us' },
      { to: '/case-study/hsvdrone/', label: 'hsvdrone.com' },
      { to: '/case-study/themeaningsoflife/', label: 'themeaningsoflife.com' },
    ],
  },
];

const SecurityBadge = () => {
  const [label, setLabel] = useState('Security details');
  useEffect(() => {
    let live = true;
    fetch('https://security-api.ochai.dev/status?host=' + encodeURIComponent(window.location.hostname))
      .then((r) => r.json())
      .then((d) => {
        if (!live || !d || !d.checks || !d.summary || (d.summary.warn || 0) > 0) return;
        const tls = d.checks.find((c) => c.id === 'tls13');
        const m = Math.max(0, Math.round((Date.now() - new Date(d.checkedAt).getTime()) / 60000));
        const parts = ['Checked live'];
        if (tls && tls.status === 'pass') parts.push('TLS 1.3');
        parts.push(m < 1 ? 'just now' : m + ' min ago');
        setLabel(parts.join(' \u00b7 '));
      })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return (
    <Link to="/security/status/" className="inline-flex items-center gap-2 text-white hover:text-cyan-400 text-sm transition-colors" aria-label={'Security status. ' + label + '. Opens the live security page.'}>
      <svg viewBox="0 0 64 72" width="20" height="22" aria-hidden="true" focusable="false">
        <path d="M32 3 58 12v22c0 17-11 29-26 35C17 63 6 51 6 34V12z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        <rect x="21" y="31" width="22" height="17" rx="3" fill="currentColor" />
        <path d="M25 31v-5a7 7 0 0 1 14 0v5" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
      <span>{label}</span>
    </Link>
  );
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Mail, label: 'Email', url: 'mailto:jeremy@ochai.dev' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/jeremy-och-ai-full-stack' },
    { icon: Twitter, label: 'Twitter', url: 'https://x.com/OchAI_fullstack' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 relative" style={{ zIndex: 50 }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-8">
          
          {/* Logo moved from header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img 
              src="/images/infinity_gold.webp" 
              alt="OchAI logo" 
              width={350}
              height={195}
              className="h-28 w-auto"
            />
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-slate-800/50 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500/50 rounded-full flex items-center justify-center transition-all duration-300"
                  aria-label={social.label}
                >
                  <Icon className="w-5 h-5 text-slate-300 hover:text-cyan-400 transition-colors" />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Proof link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/#case-studies" className="text-white hover:text-cyan-400 text-sm transition-colors">
              The work speaks first if you need it to &rarr;
            </Link>
          </motion.div>

          {/* Site map — plain links so crawlers see them in the prerendered HTML
              (the header dropdowns only render on open). */}
          <nav aria-label="Footer" className="w-full max-w-3xl border-t border-slate-800/70 pt-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
              {footerGroups.map((group) => (
                <div key={group.label}>
                  <h2 className="text-[11px] font-semibold uppercase tracking-widest text-white mb-3">
                    {group.label}
                  </h2>
                  <ul className="space-y-2">
                    {group.links.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="inline-block py-1 text-xs text-white hover:text-cyan-400 transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Trust row: live security status + Cloudflare acknowledgement */}
          <div className="flex flex-col items-center gap-3">
            <SecurityBadge />
            <a href="https://www.cloudflare.com/" target="_blank" rel="noopener noreferrer" aria-label="Built with Cloudflare">
              <img src="/built-with-cloudflare.svg" alt="Built with Cloudflare" width={184} height={39} loading="lazy" />
            </a>
            <p className="text-slate-300 text-[11px] text-center max-w-md">
              Cloudflare and the Cloudflare logo are trademarks of Cloudflare, Inc. OchAI is not affiliated with Cloudflare.
            </p>
          </div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-white text-sm"
          >
            © {currentYear} OchAI — Jeremy Och. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
