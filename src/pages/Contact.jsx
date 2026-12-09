// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Mail, Phone, MapPin, Send, Building2, Clock } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { toast } from 'sonner';

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: '', email: '', company: '', phone: '', subject: '', message: ''
//   });
//   const [sending, setSending] = useState(false);

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setSending(true);

//   try {
//     const response = await fetch('/send-email.php', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(formData),
//     });

//     if (response.ok) {
//       alert('Message sent successfully!');
//       setFormData({ name: '', email: '', company: '', phone: '', subject: '', message: '' });
//     } else {
//       throw new Error('Server error');
//     }
//   } catch (error) {
//     alert('Failed to send message.');
//   } finally {
//     setSending(false);
//   }
// };

//   return (
//     <div>
//       {/* Hero */}
//       <section className="bg-gray-600 pt-12 pb-16">
//         <div className="max-w-7xl mx-auto px-4 lg:px-8">
//           <span className="font-mono text-xs text-signal-red tracking-widest uppercase">Contact</span>
//           <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mt-3 mb-4">
//             Get In <span className="text-signal-red">Touch</span>
//           </h1>
//           <p className="text-gray-400 text-lg max-w-2xl">
//             Whether you need Beckhoff products, technical support, or a custom automation solution —
//             our team is ready to assist.
//           </p>
//         </div>
//       </section>

//       <section className="bg-industrial-grey py-16 md:py-24">
//         <div className="max-w-7xl mx-auto px-4 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//             {/* Contact Info */}
//             <div className="space-y-6">
//               <div>
//                 <h2 className="font-heading font-bold text-2xl text-text-primary mb-6">Contact Information</h2>
//               </div>

//               {[
//               { icon: Building2, label: 'Company', value: 'East New Technology' },
//               { icon: MapPin, label: 'Address', value: 'Cairo, Egypt' },
//               { icon: Mail, label: 'Email', value: 'info@eastnewtech.com' },
//               { icon: Phone, label: 'Phone', value: '+20 101 150 4011 , +20 122 260 9603' },
//               { icon: Clock, label: 'Working Hours', value: 'Sun – Thu: 9:00 AM – 5:00 PM' }].
//               map((item) =>
//               <div key={item.label} className="flex items-start gap-4">
//                   <div className="w-10 h-10 bg-signal-red/10 rounded-sm flex items-center justify-center shrink-0">
//                     <item.icon className="w-5 h-5 text-signal-red" />
//                   </div>
//                   <div>
//                     <span className="block font-mono text-xs text-gray-400 uppercase">{item.label}</span>
//                     <span className="block text-sm mt-0.5 text-text-primary">{item.value}</span>
//                   </div>
//                 </div>
//               )}

//               <div className="bg-gray-600 rounded-sm p-6 mt-8">
//                 <span className="font-mono text-xs text-signal-red tracking-wider">BECKHOFF PRODUCTS</span>
//                 <p className="text-gray-400 text-sm mt-2">
//                   For direct product inquiries and quotations, reach out to our sales team.
//                   We provide the full Beckhoff product catalog with local support.
//                 </p>
//               </div>
//             </div>

//             {/* Contact Form */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="lg:col-span-2">

//               <div className="bg-white rounded-sm border border-gray-200 p-8">
//                 <h3 className="font-heading font-semibold text-xl text-text-primary mb-6">Send us a Message</h3>
//                 <form onSubmit={handleSubmit} className="space-y-5">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Full Name *</label>
//                       <Input
//                         required
//                         value={formData.name}
//                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                         className="rounded-sm"
//                         placeholder="Your name" />

//                     </div>
//                     <div>
//                       <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Email *</label>
//                       <Input
//                         required
//                         type="email"
//                         value={formData.email}
//                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                         className="rounded-sm"
//                         placeholder="your@email.com" />

//                     </div>
//                     <div>
//                       <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Company</label>
//                       <Input
//                         value={formData.company}
//                         onChange={(e) => setFormData({ ...formData, company: e.target.value })}
//                         className="rounded-sm"
//                         placeholder="Company name" />

//                     </div>
//                     <div>
//                       <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Phone</label>
//                       <Input
//                         value={formData.phone}
//                         onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                         className="rounded-sm"
//                         placeholder="+20 XXXXXXXXXX" />

//                     </div>
//                   </div>

//                   <div>
//                     <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Subject *</label>
//                     <Select value={formData.subject} onValueChange={(v) => setFormData({ ...formData, subject: v })}>
//                       <SelectTrigger className="rounded-sm">
//                         <SelectValue placeholder="Select a subject" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="product_inquiry">Product Inquiry</SelectItem>
//                         <SelectItem value="technical_support">Technical Support</SelectItem>
//                         <SelectItem value="project_consultation">Project Consultation</SelectItem>
//                         <SelectItem value="training">Training & Webinars</SelectItem>
//                         <SelectItem value="general">General Inquiry</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div>
//                     <label className="block font-mono text-xs text-gray-400 uppercase mb-1.5">Message *</label>
//                     <Textarea
//                       required
//                       value={formData.message}
//                       onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                       className="rounded-sm min-h-[120px]"
//                       placeholder="Describe your inquiry..." />

//                   </div>

//                   <Button
//                     type="submit"
//                     disabled={sending}
//                     className="bg-signal-red hover:bg-red-700 text-white rounded-sm w-full md:w-auto px-8 font-heading font-semibold">

//                     {sending ? 'Sending...' :
//                     <>Send Message <Send className="w-4 h-4 ml-2" /></>
//                     }
//                   </Button>
//                 </form>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>
//     </div>);

// }

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Building2,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Zap,
  MessageSquare,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { toast } from "sonner";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

// Contact Information
const contactInfo = [
  {
    icon: Building2,
    label: "Company",
    value: "East New Technology",
    detail: "Industrial Automation Solutions",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Cairo, Egypt",
    detail: "Serving clients across Egypt",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: "info@eastnewtech.com",
    detail: "Send us your inquiries",
  },
  {
    icon: Phone,
    label: "Phone Numbers",
    value: "+20 101 150 4011",
    detail: "+20 122 260 9603",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Sunday – Thursday",
    detail: "9:00 AM – 5:00 PM",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  // Update Form Fields
  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.subject) {
      toast.error("Please select a subject.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      toast.success("Message sent successfully!", {
        description: "Our team will get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Unable to send your message", {
        description: "Please try again later or contact us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "rounded-lg border-gray-200 bg-gray-50/70 focus-visible:bg-white focus-visible:border-red-500 focus-visible:ring-red-500/10 transition-all duration-300 h-12";

  const labelClass =
    "block text-xs font-semibold tracking-wider uppercase text-gray-500 mb-2";

  return (
    <div className="overflow-hidden bg-white relative">
      <svg aria-hidden="true" focusable="false" className="absolute w-0 h-0">
        <defs>
          <filter id="blob-goo">
            <feGaussianBlur
              in="SourceGraphic"
              result="blur"
              stdDeviation="10"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -7"
              result="goo"
            />
            <feBlend in2="goo" in="SourceGraphic" result="mix" />
          </filter>
        </defs>
      </svg>

      {/* ================= HERO SECTION ================= */}

      <section className="relative bg-[#111315] pt-24 pb-28 md:pt-32 md:pb-36 overflow-hidden">
        {/* Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        {/* Animated Red Glow */}
        <motion.div
          animate={{
            opacity: [0.15, 0.35, 0.15],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-red-600/20 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 text-red-500 text-xs font-bold tracking-[0.25em] uppercase">
                <span className="w-7 h-[2px] bg-red-500" />
                Contact Us
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-heading font-bold text-5xl md:text-7xl text-white mt-7 leading-[1.1]"
            >
              Let's Build
              <br />
              Something
              <span className="text-red-500"> Powerful.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-gray-400 text-base md:text-lg mt-7 max-w-xl leading-relaxed"
            >
              Have a project in mind? Looking for Beckhoff products or expert
              automation support? Let's talk about your next industrial
              solution.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 mt-9 text-sm text-gray-400"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              We're ready to assist your business
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Animated Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px]">
          <div className="animate-data-trace bg-gradient-to-r from-signal-red via-signal-red to-transparent h-full" />
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="bg-[#F6F7F8] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* ================= LEFT SIDE ================= */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="lg:col-span-4"
            >
              <motion.div variants={fadeUp}>
                <span className="text-red-600 text-xs font-bold tracking-[0.2em] uppercase">
                  Get In Touch
                </span>

                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mt-4 leading-tight">
                  We'd Love To
                  <br />
                  Hear From You.
                </h2>

                <p className="text-gray-500 mt-5 leading-relaxed text-sm md:text-base">
                  Whether you need technical assistance, product information, or
                  a customized automation solution, our team is just a message
                  away.
                </p>
              </motion.div>

              {/* Contact Information Cards */}
              <div className="space-y-4 mt-10">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.label}
                      variants={fadeUp}
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-300"
                    >
                      <div className="w-12 h-12 shrink-0 rounded-lg bg-red-50 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-red-600" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                          {item.label}
                        </p>

                        <p className="text-sm font-semibold text-gray-900 mt-1 break-words">
                          {item.value}
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Beckhoff Technology Card */}

              <motion.div
                variants={fadeUp}
                className="mt-6 relative overflow-hidden bg-[#151719] rounded-xl p-7"
              >
                <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full border-[25px] border-red-600/10" />

                <div className="relative">
                  <div className="flex items-center gap-2 text-red-500">
                    <Zap size={17} />

                    <span className="text-xs font-bold tracking-widest">
                      BECKHOFF TECHNOLOGY
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-xl mt-4">
                    Ready for your next project?
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mt-3">
                    Get in touch with our sales team for product inquiries,
                    quotations and automation solutions.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* ================= RIGHT SIDE - FORM ================= */}

            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-8"
            >
              <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_15px_60px_rgba(0,0,0,0.05)] p-6 md:p-10 lg:p-12">
                {/* Form Header */}

                <div className="flex items-start justify-between gap-4 mb-9">
                  <div>
                    <div className="flex items-center gap-2 text-red-600">
                      <MessageSquare size={17} />

                      <span className="text-xs font-bold tracking-widest uppercase">
                        Send an Inquiry
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mt-3">
                      Send us a Message
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      Fill out the form and we'll get back to you.
                    </p>
                  </div>

                  <div className="hidden md:flex w-14 h-14 rounded-xl bg-red-50 items-center justify-center">
                    <Send className="w-6 h-6 text-red-600" />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Full Name *</label>

                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        className={inputClass}
                        placeholder="John Smith"
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className={inputClass}
                        placeholder="john@company.com"
                        autoComplete="email"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Company</label>
                      <Input
                        value={formData.company}
                        onChange={(e) => updateField("company", e.target.value)}
                        className={inputClass}
                        placeholder="Your company"
                        autoComplete="organization"
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Phone Number</label>

                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className={inputClass}
                        placeholder="+20 XXX XXX XXXX"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Subject *</label>
                    <Select
                      value={formData.subject}
                      onValueChange={(v) => updateField("subject", v)}
                    >
                      <SelectTrigger className={`${inputClass} w-full`}>
                        <SelectValue placeholder="What can we help you with?" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="product_inquiry">
                          Product Inquiry
                        </SelectItem>

                        <SelectItem value="technical_support">
                          Technical Support
                        </SelectItem>

                        <SelectItem value="project_consultation">
                          Project Consultation
                        </SelectItem>

                        <SelectItem value="training">
                          Training & Webinars
                        </SelectItem>

                        <SelectItem value="general">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className={labelClass}>Your Message *</label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      className="rounded-lg border-gray-200 bg-gray-50/70 focus-visible:bg-white focus-visible:border-red-500 focus-visible:ring-red-500/10 transition-all duration-300 min-h-[150px] resize-none"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={sending}
                      className="blob-btn blob-btn--primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="blob-btn__label flex items-center gap-2">
                        {sending ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </span>

                      <span className="blob-btn__inner">
                        <span className="blob-btn__blobs">
                          <span className="blob-btn__blob" />
                          <span className="blob-btn__blob" />
                          <span className="blob-btn__blob" />
                          <span className="blob-btn__blob" />
                        </span>
                      </span>
                    </button>

                    <p className="text-xs text-gray-400 mt-5">
                      <CheckCircle2 className="w-3.5 h-3.5 inline mr-1 text-green-500" />
                      Your information will only be used to respond to your
                      inquiry.
                    </p>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
