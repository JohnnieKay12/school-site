import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Calendar, FileText, CheckCircle, 
  Phone, Clock, UserPlus, GraduationCap, ClipboardCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Application Process Steps
const applicationSteps = [
  {
    number: '01',
    icon: Search,
    title: 'Inquiry',
    description: 'Start by exploring our website, attending an open house, or scheduling a campus tour to learn more about Horizon Academy.',
    actions: ['Schedule a campus tour', 'Attend an open house', 'Request information packet'],
  },
  {
    number: '02',
    icon: FileText,
    title: 'Submit Application',
    description: 'Complete our online application form and submit all required documents before the deadline.',
    actions: ['Complete online application', 'Submit transcripts', 'Provide recommendations'],
  },
  {
    number: '03',
    icon: Calendar,
    title: 'Assessment & Interview',
    description: 'Applicants will be invited for an entrance assessment and family interview with our admissions team.',
    actions: ['Take entrance exam', 'Family interview', 'Portfolio review (if applicable)'],
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Decision',
    description: 'Admission decisions are communicated within 2-3 weeks after completing all requirements.',
    actions: ['Receive decision letter', 'Accept offer', 'Complete enrollment'],
  },
];

// Requirements by Grade
const requirements = [
  {
    grade: 'Elementary (K-5)',
    items: [
      'Completed application form',
      'Birth certificate',
      'Immunization records',
      'Previous school records (if applicable)',
      'Family interview',
    ],
  },
  {
    grade: 'Middle School (6-8)',
    items: [
      'Completed application form',
      'Academic transcripts (2 years)',
      'Teacher recommendations (2)',
      'Entrance assessment',
      'Student essay',
      'Family interview',
    ],
  },
  {
    grade: 'High School (9-12)',
    items: [
      'Completed application form',
      'Academic transcripts (3 years)',
      'Teacher recommendations (2)',
      'Entrance assessment',
      'Student essay',
      'Extracurricular activities list',
      'Family interview',
    ],
  },
];

// Tuition & Fees
const tuitionFees = [
  {
    level: 'Elementary School',
    grades: 'K-5',
    tuition: '$18,500',
    fees: '$2,000',
    total: '$20,500',
  },
  {
    level: 'Middle School',
    grades: '6-8',
    tuition: '$21,000',
    fees: '$2,500',
    total: '$23,500',
  },
  {
    level: 'High School',
    grades: '9-12',
    tuition: '$24,000',
    fees: '$3,000',
    total: '$27,000',
  },
];

// Important Dates
const importantDates = [
  { event: 'Application Opens', date: 'September 1, 2025' },
  { event: 'Open House', date: 'October 15, 2025' },
  { event: 'Priority Deadline', date: 'January 15, 2026' },
  { event: 'Regular Deadline', date: 'March 1, 2026' },
  { event: 'Decision Notifications', date: 'March 31, 2026' },
  { event: 'Enrollment Deadline', date: 'April 15, 2026' },
];

// FAQs
const faqs = [
  {
    question: 'What is the acceptance rate?',
    answer: 'Our acceptance rate varies by grade level, typically ranging from 60-75%. We look for students who will thrive in our academically rigorous environment and contribute positively to our community.',
  },
  {
    question: 'Is financial aid available?',
    answer: 'Yes, we offer need-based financial aid to qualifying families. Approximately 25% of our students receive some form of financial assistance. Aid applications are submitted separately and do not affect admission decisions.',
  },
  {
    question: 'Do you accept international students?',
    answer: 'Yes, we welcome international students and have a dedicated support program to help them adjust to life at Horizon Academy. ESL support is available for students who need it.',
  },
  {
    question: 'What is the average class size?',
    answer: 'Our average class size is 18 students, with a student-to-teacher ratio of 15:1. This ensures personalized attention and meaningful student-teacher relationships.',
  },
  {
    question: 'Are there scholarships available?',
    answer: 'Yes, we offer merit-based scholarships for exceptional students in academics, arts, and athletics. Scholarship applications are due by January 15th.',
  },
];

// Process Step Component
function ProcessStep({ step, index, isVisible }: { step: typeof applicationSteps[0]; index: number; isVisible: boolean }) {
  return (
    <div
      className={`relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Connector Line */}
      {index < applicationSteps.length - 1 && (
        <div className="hidden lg:block absolute top-16 left-1/2 w-full h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
      )}
      
      <div className="glass-card p-8 h-full">
        <div className="flex items-start justify-between mb-6">
          <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
            <step.icon className="w-7 h-7 text-white" />
          </div>
          <span className="text-5xl font-bold text-white/10">{step.number}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
        <p className="text-muted-foreground mb-6">{step.description}</p>
        <ul className="space-y-2">
          {step.actions.map((action, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-white/80">
              <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0" />
              {action}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// FAQ Component
function FAQItem({ faq }: { faq: typeof faqs[0] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left"
      >
        <span className="text-white font-medium pr-4">{faq.question}</span>
        <div className={`w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}>
          <span className="text-white text-lg">+</span>
        </div>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 animate-fade-in">
          <p className="text-muted-foreground">{faq.answer}</p>
        </div>
      )}
    </div>
  );
}

// Application Process Section
function ApplicationProcess() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            How to Apply
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Application <span className="text-gradient">Process</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Follow these steps to begin your journey at Horizon Academy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {applicationSteps.map((step, index) => (
            <ProcessStep key={index} step={step} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Requirements Section
function RequirementsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            What You Need
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Admission <span className="text-gradient">Requirements</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {requirements.map((req, index) => (
            <div
              key={index}
              className={`glass-card p-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{req.grade}</h3>
              </div>
              <ul className="space-y-3">
                {req.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tuition Section
function TuitionSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute top-1/2 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/5 to-transparent pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Investment in Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tuition & <span className="text-gradient">Fees</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transparent pricing for the 2024-2025 academic year. Financial aid is available for qualifying families.
          </p>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-semibold">Level</th>
                  <th className="text-left p-6 text-white font-semibold">Grades</th>
                  <th className="text-right p-6 text-white font-semibold">Tuition</th>
                  <th className="text-right p-6 text-white font-semibold">Fees</th>
                  <th className="text-right p-6 text-white font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {tuitionFees.map((fee, index) => (
                  <tr
                    key={index}
                    className={`border-b border-white/5 transition-all duration-700 ${
                      isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <td className="p-6 text-white font-medium">{fee.level}</td>
                    <td className="p-6 text-muted-foreground">{fee.grades}</td>
                    <td className="p-6 text-right text-white">{fee.tuition}</td>
                    <td className="p-6 text-right text-muted-foreground">{fee.fees}</td>
                    <td className="p-6 text-right text-gradient font-bold">{fee.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-white/5">
            <p className="text-muted-foreground text-sm">
              * Additional fees may apply for extracurricular activities, uniforms, and optional programs.
              Payment plans are available. Contact our admissions office for more information.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/contact">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full">
              <Phone className="mr-2 w-4 h-4" />
              Contact Admissions for Financial Aid
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Important Dates Section
function DatesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Mark Your Calendar
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Important <span className="text-gradient">Dates</span>
          </h2>
        </div>

        <div className="space-y-4">
          {importantDates.map((date, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-6 glass-card transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <span className="text-white font-medium">{date.event}</span>
              </div>
              <span className="text-indigo-500 font-semibold">{date.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Common Questions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <FAQItem faq={faq} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-pink-500/10" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Apply?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Take the first step towards an exceptional education. Our admissions team is here to help you through every step of the process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-white rounded-full px-8 py-6 text-lg"
            >
              <UserPlus className="mr-2 w-5 h-5" />
              Start Application
            </Button>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
              >
                <Phone className="mr-2 w-5 h-5" />
                Contact Admissions
              </Button>
            </Link>
          </div>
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
          Admission <span className="text-gradient">Process</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Join our community of learners. Learn about our application process, requirements, and important dates.
        </p>
      </div>
    </section>
  );
}

// Main Admissions Component
export function Admissions() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <ApplicationProcess />
      <RequirementsSection />
      <TuitionSection />
      <DatesSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
