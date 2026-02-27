import { useEffect, useRef } from 'react';
import { Target, Eye, Heart, Award, Users, BookOpen, Lightbulb, Globe } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Timeline Component
function Timeline() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const milestones = [
    {
      year: '1995',
      title: 'Foundation',
      description: 'Horizon Academy was founded with a vision to provide quality education and nurture future leaders.',
    },
    {
      year: '2005',
      title: 'Expansion',
      description: 'Opened new state-of-the-art facilities including science labs, library, and sports complex.',
    },
    {
      year: '2012',
      title: 'STEM Excellence',
      description: 'Launched comprehensive STEM programs and robotics club, winning first national competition.',
    },
    {
      year: '2018',
      title: 'Global Recognition',
      description: 'Recognized as one of the top 100 schools nationally for academic excellence.',
    },
    {
      year: '2023',
      title: 'Innovation Hub',
      description: 'Opened the Innovation Center with AI lab, maker space, and digital arts studio.',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Our <span className="text-gradient">History</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-indigo-500 via-pink-500 to-indigo-500 hidden md:block" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Left Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-3 md:text-left md:pl-12'}`}>
                  <div className="glass-card p-6 inline-block">
                    <span className="text-3xl font-bold text-gradient">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-white mt-2">{milestone.title}</h3>
                    <p className="text-muted-foreground mt-2 max-w-sm">{milestone.description}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full bg-gradient-primary z-10 my-4 md:my-0 shadow-glow" />

                {/* Right Spacer */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Mission & Vision Section
function MissionVisionSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mission */}
          <div
            className={`glass-card p-10 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To provide a transformative educational experience that empowers students to become 
              critical thinkers, compassionate leaders, and lifelong learners. We are committed to 
              fostering academic excellence, creativity, and character development in a supportive 
              and inclusive environment.
            </p>
          </div>

          {/* Vision */}
          <div
            className={`glass-card p-10 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be a premier educational institution recognized globally for innovation, excellence, 
              and student success. We envision a community where every student discovers their unique 
              potential and develops the skills and values needed to make a positive impact on the world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Core Values Section
function CoreValuesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const values = [
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards and promote honesty in all our actions.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace creativity and encourage innovative thinking to solve complex problems.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive environment where everyone feels valued and respected.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in academics, arts, and athletics.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Globe,
      title: 'Diversity',
      description: 'We celebrate different perspectives and cultures that enrich our community.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BookOpen,
      title: 'Lifelong Learning',
      description: 'We inspire curiosity and a passion for continuous growth and discovery.',
      color: 'from-violet-500 to-purple-500',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="absolute top-1/2 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/5 to-transparent pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            What We Stand For
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-gradient">Core Values</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            These principles guide everything we do at Horizon Academy, shaping our culture and defining who we are.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`group glass-card p-8 transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Leadership Section
function LeadershipSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const leaders = [
    {
      name: 'Dr. Margaret Thompson',
      role: 'Principal',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
      bio: 'With over 25 years in education, Dr. Thompson leads our school with passion and vision.',
    },
    {
      name: 'James Mitchell',
      role: 'Vice Principal',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      bio: 'Mr. Mitchell oversees academic programs and student development initiatives.',
    },
    {
      name: 'Dr. Sarah Chen',
      role: 'Academic Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
      bio: 'Dr. Chen ensures curriculum excellence and innovative teaching methods.',
    },
    {
      name: 'Robert Williams',
      role: 'Student Affairs Director',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'Mr. Williams creates a supportive environment for student growth and wellbeing.',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            School <span className="text-gradient">Leadership</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className={`group text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative mb-6 mx-auto w-48 h-48">
                <div className="absolute -inset-2 bg-gradient-primary rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="relative w-full h-full rounded-full object-cover border-4 border-white/10 group-hover:border-indigo-500/50 transition-colors"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
              <p className="text-indigo-500 font-medium mb-3">{leader.role}</p>
              <p className="text-muted-foreground text-sm">{leader.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Campus Section
function CampusSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const facilities = [
    {
      title: 'Academic Buildings',
      description: 'Modern classrooms equipped with the latest technology',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop',
    },
    {
      title: 'Science Labs',
      description: 'State-of-the-art laboratories for hands-on learning',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
    },
    {
      title: 'Library & Media Center',
      description: 'Extensive collection of resources and study spaces',
      image: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=600&h=400&fit=crop',
    },
    {
      title: 'Sports Complex',
      description: 'Olympic-sized pool, gymnasium, and athletic fields',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Campus
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            World-Class <span className="text-gradient">Facilities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our 50-acre campus features modern facilities designed to support learning, creativity, and wellness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className={`group relative rounded-3xl overflow-hidden h-72 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img
                src={facility.image}
                alt={facility.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">{facility.title}</h3>
                <p className="text-white/80">{facility.description}</p>
              </div>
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
          About <span className="text-gradient">Horizon Academy</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover our story, our values, and our commitment to excellence in education.
        </p>
      </div>
    </section>
  );
}

// Main About Component
export function About() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <MissionVisionSection />
      <CoreValuesSection />
      <Timeline />
      <CampusSection />
      <LeadershipSection />
    </div>
  );
}
