import React, { useRef, useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import emailjs from '@emailjs/browser';
import { FileText, Mail, Calendar, Check, Copy, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";

export function ContactSection() {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    emailjs.sendForm(
      'service_oq20bin',
      'template_7bz6s1c',
      form.current,
      'qli7j_xe5C48X7ty5'
    )
      .then((result) => {
        console.log(result.text);
        setIsSubmitting(false);
        setSubmitStatus('success');
        e.target.reset();
        setTimeout(() => setSubmitStatus(null), 5000);
      }, (error) => {
        console.log(error.text);
        setIsSubmitting(false);
        setSubmitStatus('error');
      });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("mohammedabrar934@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="w-full py-24 px-6 bg-[#050505] border-t border-gray-900 text-white relative">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
              Initialize Connection
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Let's Build Intelligent Systems Together.
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed font-normal">
            Whether you want to discuss full-time roles at AI labs, custom multi-agent logic, pgvector pipeline designs, or project architecture syncs, get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Left Side: System Sync Action Links */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left gap-8">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white mb-6">Direct Interfaces</h3>
              
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/mohammed-abrar-ba0222304/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 bg-[#101010] border border-gray-900 rounded-xl hover:border-purple-500/40 hover:bg-[#101010]/80 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                  <div>
                    <h4 className="text-sm font-bold text-white">LinkedIn</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Professional credentials & career updates</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-700 group-hover:text-purple-400 transition-colors">/connect</span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/A-ES"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 bg-[#101010] border border-gray-900 rounded-xl hover:border-purple-500/40 hover:bg-[#101010]/80 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                  <div>
                    <h4 className="text-sm font-bold text-white">GitHub</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Open source agent streams & packages</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-700 group-hover:text-purple-400 transition-colors">/follow</span>
              </a>

              {/* Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 bg-[#101010] border border-gray-900 rounded-xl hover:border-purple-500/40 hover:bg-[#101010]/80 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Curriculum Vitae</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Detailed system engineer roadmap</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-700 group-hover:text-purple-400 transition-colors">/download</span>
              </a>

              {/* Schedule Call */}
              <a
                href="https://calendly.com/mohammedabrar934"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 bg-[#101010] border border-gray-900 rounded-xl hover:border-cyan-500/40 hover:bg-[#101010]/80 transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Schedule Call</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Arrange 15-minute system synchronization</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-gray-700 group-hover:text-cyan-400 transition-colors">/book</span>
              </a>

              {/* Copy Email Action Button */}
              <button
                onClick={copyEmail}
                className="w-full flex items-center justify-between p-4 bg-[#101010] border border-gray-900 rounded-xl hover:border-purple-500/40 hover:bg-[#101010]/80 transition-all duration-300 group relative"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-500 group-hover:text-purple-400 transition-colors" />
                  <div>
                    <h4 className="text-sm font-bold text-white">mohammedabrar934@gmail.com</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">Send direct operational parameters</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-xs font-mono text-gray-700 group-hover:text-purple-400 transition-colors">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>copy</span>
                    </>
                  )}
                </div>
              </button>
            </div>
            
            <div className="text-[11px] font-mono text-gray-600">
              LOCATION: BANGALORE, IN • GMT+5:30
            </div>
          </div>

          {/* Right Side: Message Payload Ingestion Console */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-gray-900 p-8 rounded-2xl shadow-2xl relative flex flex-col justify-between text-left">
            <div className="absolute top-3 right-4 text-[10px] font-mono text-gray-700">
              INGESTION_MODULE: ON
            </div>
            
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="from_name" className="text-xs font-mono text-gray-500 uppercase">Sender Name</Label>
                  <Input 
                    type="text" 
                    id="from_name" 
                    name="from_name" 
                    placeholder="e.g. John Doe" 
                    className="bg-black/50 border-gray-900 focus-visible:ring-purple-500 font-mono text-xs placeholder:text-gray-800" 
                    required 
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="from_email" className="text-xs font-mono text-gray-500 uppercase">Return Email</Label>
                  <Input 
                    type="email" 
                    id="from_email" 
                    name="from_email" 
                    placeholder="e.g. client@domain.ai" 
                    className="bg-black/50 border-gray-900 focus-visible:ring-purple-500 font-mono text-xs placeholder:text-gray-800" 
                    required 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message" className="text-xs font-mono text-gray-500 uppercase">Message Parameter Payload</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  placeholder="Insert instructions or collaborative system details here..." 
                  rows={6} 
                  className="bg-black/50 border-gray-900 focus-visible:ring-purple-500 resize-none font-mono text-xs placeholder:text-gray-800" 
                  required 
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-6 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-xl text-xs uppercase font-mono tracking-wider shadow-[0_0_20px_rgba(147,51,234,0.15)]"
              >
                {isSubmitting ? (
                  <span>TRANSMITTING PAYLOAD...</span>
                ) : (
                  <>
                    <span>Transmit Message Ingestion</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </Button>

              {/* Status Messages */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-emerald-400 text-xs font-mono mt-4 flex items-center gap-1.5 justify-center"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>TRANSMISSION COMPLETE. Parameters catalogued. I will reply soon.</span>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-xs font-mono mt-4 flex items-center gap-1.5 justify-center"
                  >
                    <span>TRANSMISSION ERROR. Check server connection logs or retry.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}