import { useState } from 'react';

const inputClass =
  "bg-card border border-borderc rounded-lg text-[#F0F0F0] px-4 py-3 text-sm font-body w-full outline-none transition-colors duration-200 focus:border-lime/40";

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', business: '', service: '', project: '' });
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-32 bg-dark relative overflow-hidden">
      <span className="absolute top-1/3 right-0 w-96 h-96 bg-lime/5 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="text-[11px] tracking-[3px] text-muted uppercase flex items-center gap-3 mb-6 relative">
        <span className="block w-10 h-px bg-borderc" />Let's Build
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-20 items-start relative">
        {/* LEFT */}
        <div>
          <h2 className="font-display leading-[0.95] mt-4 text-[clamp(40px,6vw,80px)]">
            Have a brand<br />worth <span className="text-lime">filming?</span>
          </h2>
          <p className="text-[15px] text-muted leading-relaxed mt-5 max-w-[360px]">
            Tell us about your business — we'll come back with a clear plan, sample direction and a fair quote within 24 hours.
          </p>
          <div className="mt-10 flex flex-col gap-3">
            {[
              { href: 'https://wa.me/918949297382', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21" /></svg>, label: 'WHATSAPP', val: '+91 89492 97382', action: 'Chat now →' },
              { href: 'mailto:graphixflow0134@gmail.com', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>, label: 'EMAIL', val: 'graphixflow0134@gmail.com', action: 'Send →' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between px-5 py-4 border border-borderc rounded-lg no-underline text-[#F0F0F0] transition-all duration-300 hover:border-lime hover:bg-lime/[0.03]"
                style={{ cursor: 'none' }}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 bg-lime/10 rounded-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    {link.icon}
                  </div>
                  <div>
                    <div className="text-[11px] tracking-wider uppercase text-muted">{link.label}</div>
                    <div className="text-sm text-[#F0F0F0] mt-0.5">{link.val}</div>
                  </div>
                </div>
                <div className="text-xs text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime">{link.action}</div>
              </a>
            ))}
          </div>
        </div>

        {/* FORM */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-widest uppercase text-muted">Your Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Aarav Mehta" className={inputClass} style={{ cursor: 'none' }} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-widest uppercase text-muted">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@brand.com" className={inputClass} style={{ cursor: 'none' }} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-widest uppercase text-muted">Phone / WhatsApp</label>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 9XXXXXXXXX" className={inputClass} style={{ cursor: 'none' }} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-widest uppercase text-muted">Business Type</label>
              <select name="business" value={form.business} onChange={handleChange} className={`${inputClass} appearance-none`} style={{ cursor: 'none' }}>
                <option value="" disabled>Select industry</option>
                <option>Clinic / Healthcare</option>
                <option>Cafe / F&B</option>
                <option>Real Estate</option>
                <option>Product / E-Commerce</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] tracking-widest uppercase text-muted">Service Needed</label>
            <select name="service" value={form.service} onChange={handleChange} className={`${inputClass} appearance-none`} style={{ cursor: 'none' }}>
              <option value="" disabled>Pick a service</option>
              <option>Brand Film</option>
              <option>Social Reels</option>
              <option>CGI & Motion</option>
              <option>Web Design</option>
              <option>Full Package</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] tracking-widest uppercase text-muted">Tell Us About the Project</label>
            <textarea
              name="project" value={form.project} onChange={handleChange}
              placeholder="Brief, timeline, references — anything helps." rows={4}
              className={`${inputClass} resize-y min-h-[100px]`} style={{ cursor: 'none' }}
            />
          </div>
          <button
            className="mt-2 bg-lime text-dark border-none px-8 py-4 rounded-full text-sm font-semibold font-body w-full tracking-wide transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(200,255,0,0.25)] animate-pulse-glow"
            style={{ cursor: 'none' }}
          >
            Send Brief →
          </button>
        </div>
      </div>
    </section>
  );
}
