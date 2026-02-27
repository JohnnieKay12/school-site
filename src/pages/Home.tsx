import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, BookOpen, Users, Trophy, Calendar, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Hero Section
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-title span',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'power3.out', delay: 0.5 }
      );
      gsap.fromTo(
        '.hero-subtitle',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1 }
      );
      gsap.fromTo(
        '.hero-cta',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.2 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/images/hero-poster.jpg"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-98-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/60 to-navy-900" />
      </div>

      {/* Gradient Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight overflow-hidden">
          {'Unlock Your Potential at'.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-4">{word}</span>
          ))}
          <br />
          {'Horizon Academy'.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-4 text-gradient">{word}</span>
          ))}
        </h1>
        <p className="hero-subtitle text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join a community of learners dedicated to academic excellence, creativity, and personal growth. 
          Discover your passion and shape your future with us.
        </p>
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/admissions">
            <Button
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-white rounded-full px-8 py-6 text-lg magnetic-btn animate-pulse-glow"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link to="/about">
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-sm">Scroll to explore</span>
        <ChevronDown className="w-6 h-6 animate-bounce-subtle" />
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const graduationRate = useCountUp(95, 2000);
  const extracurriculars = useCountUp(50, 2000);
  const teacherRatio = useCountUp(12, 2000);
  const students = useCountUp(2000, 2000);

  const stats = [
    { value: graduationRate, suffix: '%', label: 'Graduation Rate', icon: Trophy },
    { value: extracurriculars, suffix: '+', label: 'Extracurriculars', icon: Calendar },
    { value: teacherRatio, prefix: '1:', label: 'Teacher Ratio', icon: Users },
    { value: students, suffix: '+', label: 'Students', icon: BookOpen },
  ];

  return (
    <section ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`glass-card p-8 text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">
                {stat.prefix && <span>{stat.prefix}</span>}
                <span ref={stat.value.countRef} className="counter-number">
                  {stat.value.count}
                </span>
                <span>{stat.suffix}</span>
              </div>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Preview Section
function AboutPreviewSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              We Are <span className="text-gradient">Horizon Academy</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A leading institution committed to nurturing the next generation of thinkers, 
              leaders, and innovators. Founded in 1995, we have consistently ranked among the 
              top schools in the region, providing exceptional education that prepares students 
              for success in an ever-changing world.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our dedicated faculty, state-of-the-art facilities, and comprehensive curriculum 
              create an environment where every student can thrive academically, socially, and 
              personally.
            </p>
            <Link to="/about">
              <Button className="bg-gradient-primary hover:opacity-90 text-white rounded-full px-6">
                Discover Our Story
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-2xl opacity-30" />
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1561089489-f13d5e730d72?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Students in classroom"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 glass-card p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-2xl">28+</p>
                    <p className="text-muted-foreground text-sm">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Academics Preview Section
function AcademicsPreviewSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const programs = [
    {
      title: 'Science & Technology',
      description: 'State-of-the-art labs and STEM curriculum preparing students for the future.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
    },
    {
      title: 'Arts & Humanities',
      description: 'Fostering creativity through visual and performing arts programs.',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop',
    },
    {
      title: 'Sports & Athletics',
      description: 'Building teamwork and physical excellence through competitive sports.',
      image: 'https://plus.unsplash.com/premium_photo-1685055940315-ee5f15a10661?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Academic Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gradient">Academic Programs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our diverse range of programs designed to nurture every student's unique talents and interests.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`group glass-card overflow-hidden transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
                <p className="text-muted-foreground mb-4">{program.description}</p>
                <Link
                  to="/academics"
                  className="inline-flex items-center text-indigo-500 hover:text-indigo-400 transition-colors"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/academics">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8">
              View All Programs
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Events Preview Section
function EventsPreviewSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const events = [
    {
      title: 'Annual Science Fair',
      date: 'Oct 15',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
    },
    {
      title: 'Fall Sports Tournament',
      date: 'Nov 02',
      image: 'https://plus.unsplash.com/premium_photo-1696623776550-b4f208880b6e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      title: 'Winter Concert',
      date: 'Dec 10',
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              Upcoming Events
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              School <span className="text-gradient">Events</span>
            </h2>
          </div>
          <Link to="/events" className="mt-4 md:mt-0">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full">
              View All Events
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className={`group relative rounded-3xl overflow-hidden h-80 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img
                src={event.image}
                alt={event.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent" />
              
              {/* Date Badge */}
              <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-primary rounded-xl">
                <span className="text-white font-bold text-sm">{event.date}</span>
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                <Link
                  to="/events"
                  className="inline-flex items-center text-white/80 hover:text-white transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const testimonials = [
    {
      quote: "Horizon Academy transformed my child's confidence and academic performance. The teachers truly care about each student's success.",
      author: "Sarah Johnson",
      role: "Parent",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      quote: "The STEM programs here are exceptional. I was able to pursue my passion for robotics and won national competitions.",
      author: "Michael Chen",
      role: "Alumni, Class of 2022",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      quote: "As a teacher, I'm grateful for the supportive environment that allows us to innovate and inspire our students every day.",
      author: "Emily Rodriguez",
      role: "Science Teacher",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-gradient">Community Says</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`glass-card p-8 relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-indigo-500/20" />
              <p className="text-white/90 leading-relaxed mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-muted-foreground text-sm">{testimonial.role}</p>
                </div>
              </div>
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
      <div className="absolute inset-0 bg-gradient-primary opacity-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of students who have discovered their potential at Horizon Academy. 
            Apply now for the upcoming academic year.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button
                size="lg"
                className="bg-white text-indigo-600 hover:bg-white/90 rounded-full px-8 py-6 text-lg font-semibold"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
              >
                Schedule a Tour
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Home Component
export function Home() {
  return (
    <div className="bg-navy-900">
      <HeroSection />
      <StatsSection />
      <AboutPreviewSection />
      <AcademicsPreviewSection />
      <EventsPreviewSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
