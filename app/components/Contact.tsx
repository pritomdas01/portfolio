'use client';

import { motion } from 'framer-motion';

// No backend: the form opens the visitor's email app with the message filled in.
function sendEmail(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = `Portfolio message from ${data.get('name')}`;
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
  window.location.href = `mailto:contact.pritom01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <p className="text-violet-400 text-sm tracking-[0.3em] uppercase mb-4">Contact</p>
        <h2 className="text-4xl md:text-5xl font-bold">
          Get in Touch<span className="text-violet-400">.</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-white/50 text-lg leading-relaxed">
            Have a project in mind or want to collaborate? Drop me a message and I will get back to you soon.
          </p>
          <div className="space-y-4">
            
            {/* ফিক্স করা ইমেল লিঙ্ক */}
            <a
              href="mailto:contact.pritom01@gmail.com"
              className="flex items-center gap-4 break-all text-white/60 hover:text-violet-400 transition-colors group"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-violet-500/40 transition-colors">
                   @
               </span>
              contact.pritom01@gmail.com
            </a>
            
            {/* ফিক্স করা গিটহাব লিঙ্ক */}
            <a
              href="https://github.com/pritomdas01"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 break-all text-white/60 hover:text-violet-400 transition-colors group"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-violet-500/40 transition-colors">
                   GH
            </span>
              github.com/pritomdas01
            </a>
          </div>
        </motion.div>
         {/* Footer  */}
        <motion.form
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-4"
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
          <textarea
            rows={4}
            name="message"
            required
            placeholder="Your Message"
            className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/25"
          >
            Send via Email
          </motion.button>
        </motion.form>
      </div>

      <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.5, duration: 0.8 }}
  className="mt-20 md:mt-32 pt-12 pb-8 border-t border-white/[0.05] flex flex-col items-center gap-4"
>
  {/* সোশ্যাল লিঙ্কস */}
  <div className="flex gap-8 mb-2">
    <a 
      href="https://github.com/pritomdas01" 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-white/20 hover:text-violet-400 transition-all duration-300 text-xs tracking-widest uppercase"
    >
      Github
    </a>
    <a
      href="https://www.facebook.com/profile.php?id=61590079963436"
      target="_blank"
      rel="noopener noreferrer"
      className="text-white/20 hover:text-violet-400 transition-all duration-300 text-xs tracking-widest uppercase"
    >
      Facebook
    </a>
  </div>

  {/* আপনার নতুন টেক্সট ফরম্যাট */}
  <div className="text-center">
    <span className="text-white/20 text-sm tracking-wide">Designed & Built by </span>
    <span className="text-white font-bold tracking-tight text-lg">
      Pritom<span className="text-violet-500">.</span>
    </span>
  </div>

  {/* কপিরাইট ইয়ার */}
  <p className="text-[10px] text-white/10 tracking-[0.3em] uppercase">
    © 2026 All Rights Reserved
  </p>
</motion.div>
    </section>
  );
}
