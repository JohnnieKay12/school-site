import { useEffect, useRef, useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle,
  Facebook, Twitter, Instagram, Linkedin, Youtube,
  MessageSquare, User, AtSign, FileText, HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Contact Info
const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Education Lane', 'Cityville, ST 12345'],
    action: 'Get Directions',
    href: 'https://maps.google.com',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['Main: (555) 123-4567', 'Admissions: (555) 123-4568'],
    action: 'Call Now',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['info@horizonacademy.edu', 'admissions@horizonacademy.edu'],
    action: 'Send Email',
    href: 'mailto:info@horizonacademy.edu',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: ['Monday - Friday: 8:00 AM - 5:00 PM', 'Saturday: 9:00 AM - 12:00 PM'],
    action: null,
    href: null,
  },
];

// Departments
const departments = [
  {
    name: 'General Inquiries',
    email: 'info@horizonacademy.edu',
    phone: '(555) 123-4567',
    description: 'For general questions about the school',
  },
  {
    name: 'Admissions',
    email: 'admissions@horizonacademy.edu',
    phone: '(555) 123-4568',
    description: 'For application and enrollment questions',
  },
  {
    name: 'Student Affairs',
    email: 'studentaffairs@horizonacademy.edu',
    phone: '(555) 123-4569',
    description: 'For student support and counseling',
  },
  {
    name: 'Athletics',
    email: 'athletics@horizonacademy.edu',
    phone: '(555) 123-4570',
    description: 'For sports and physical education',
  },
];

// Social Links
const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook', color: 'from-blue-600 to-blue-700' },
  { icon: Twitter, href: '#', label: 'Twitter', color: 'from-sky-500 to-sky-600' },
  { icon: Instagram, href: '#', label: 'Instagram', color: 'from-pink-500 to-purple-600' },
  { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'from-blue-700 to-blue-800' },
  { icon: Youtube, href: '#', label: 'YouTube', color: 'from-red-600 to-red-700' },
];

// Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="glass-card p-10 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for reaching out. We'll get back to you within 24-48 hours.
        </p>
        <Button
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="border-white/20 text-white hover:bg-white/10"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8">
      <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-white text-sm font-medium mb-2">
            Full Name *
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-white text-sm font-medium mb-2">
            Email Address *
          </label>
          <div className="relative">
            <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-white text-sm font-medium mb-2">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-white text-sm font-medium mb-2">
            Subject *
          </label>
          <div className="relative">
            <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
            >
              <option value="" className="bg-navy-800">Select a subject</option>
              <option value="general" className="bg-navy-800">General Inquiry</option>
              <option value="admissions" className="bg-navy-800">Admissions</option>
              <option value="academics" className="bg-navy-800">Academics</option>
              <option value="athletics" className="bg-navy-800">Athletics</option>
              <option value="other" className="bg-navy-800">Other</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-white text-sm font-medium mb-2">
          Message *
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="How can we help you?"
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors resize-none"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-primary hover:opacity-90 text-white py-6 rounded-xl text-lg font-medium"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            Send Message
          </span>
        )}
      </Button>
    </form>
  );
}

// Contact Info Cards
function ContactCards() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className={`glass-card p-6 transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                <info.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{info.title}</h3>
              <div className="space-y-1 mb-6">
                {info.details.map((detail, i) => (
                  <p key={i} className="text-muted-foreground">{detail}</p>
                ))}
              </div>
              {info.action && info.href && (
                <a
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center text-indigo-500 hover:text-indigo-400 transition-colors"
                >
                  {info.action}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Form Section
function ContactFormSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <ContactForm />
          </div>

          {/* Sidebar */}
          <div
            className={`lg:col-span-2 space-y-8 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {/* Departments */}
            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <HelpCircle className="w-5 h-5" />
                Department Contacts
              </h4>
              <div className="space-y-6">
                {departments.map((dept, index) => (
                  <div key={index} className="border-b border-white/5 last:border-0 pb-4 last:pb-0">
                    <h5 className="text-white font-medium mb-1">{dept.name}</h5>
                    <p className="text-muted-foreground text-sm mb-2">{dept.description}</p>
                    <div className="space-y-1">
                      <a
                        href={`mailto:${dept.email}`}
                        className="flex items-center gap-2 text-indigo-400 text-sm hover:text-indigo-300"
                      >
                        <Mail className="w-4 h-4" />
                        {dept.email}
                      </a>
                      <a
                        href={`tel:${dept.phone}`}
                        className="flex items-center gap-2 text-indigo-400 text-sm hover:text-indigo-300"
                      >
                        <Phone className="w-4 h-4" />
                        {dept.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-6">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center text-white hover:opacity-90 transition-opacity`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Map Section
function MapSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Find Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gradient">Location</span>
          </h2>
        </div>

        <div
          className={`glass-card overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="aspect-video bg-navy-800 relative">
            {/* Map Placeholder - In production, replace with actual Google Maps embed */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Horizon Academy</h3>
                <p className="text-muted-foreground">123 Education Lane, Cityville, ST 12345</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-gradient-primary rounded-full text-white hover:opacity-90 transition-opacity"
                >
                  <MapPin className="w-5 h-5" />
                  Open in Google Maps
                </a>
              </div>
            </div>
            
            {/* Decorative Grid */}
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How do I schedule a campus tour?',
      answer: 'You can schedule a campus tour by filling out the contact form above, calling our admissions office at (555) 123-4568, or using our online scheduling system. Tours are available Monday through Friday at 10:00 AM and 2:00 PM.',
    },
    {
      question: 'What is the best way to reach the admissions office?',
      answer: 'The admissions office can be reached by email at admissions@horizonacademy.edu or by phone at (555) 123-4568. Office hours are Monday through Friday, 8:00 AM to 5:00 PM.',
    },
    {
      question: 'How quickly will I receive a response to my inquiry?',
      answer: 'We strive to respond to all inquiries within 24-48 business hours. During peak admission seasons, response times may be slightly longer.',
    },
    {
      question: 'Can I meet with specific teachers or department heads?',
      answer: 'Yes, we can arrange meetings with specific faculty members. Please mention your request in your message, and our staff will coordinate with the appropriate department.',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Quick Answers
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`glass-card overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-45' : ''}`}>
                  <span className="text-white text-lg">+</span>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 animate-fade-in">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Page Header
function PageHeader() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.page-title',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.page-subtitle',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={headerRef}
      className="relative pt-32 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="page-title text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
          Get In <span className="text-gradient">Touch</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          We'd love to hear from you. Reach out to us for any questions, feedback, or to schedule a visit.
        </p>
      </div>
    </section>
  );
}

// Main Contact Component
export function Contact() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <ContactCards />
      <ContactFormSection />
      <MapSection />
      <FAQSection />
    </div>
  );
}
