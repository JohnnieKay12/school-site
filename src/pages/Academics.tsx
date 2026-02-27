import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Beaker, Palette, Calculator, BookOpen, Globe, Music, 
  Cpu, Heart, Dumbbell, ArrowRight, CheckCircle,
  GraduationCap, Clock, Users, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Programs Data
const programs = [
  {
    id: 'stem',
    icon: Beaker,
    title: 'Science & Technology',
    shortDesc: 'Cutting-edge STEM education with hands-on labs and research opportunities.',
    fullDesc: 'Our Science & Technology program offers comprehensive education in Physics, Chemistry, Biology, and Computer Science. Students have access to state-of-the-art laboratories, participate in science fairs, and engage in research projects with local universities.',
    features: [
      'Advanced Placement (AP) courses in all sciences',
      'Robotics and AI programming clubs',
      'Annual science fair and competitions',
      'University research partnerships',
      '3D printing and maker space access',
    ],
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'arts',
    icon: Palette,
    title: 'Arts & Humanities',
    shortDesc: 'Nurture creativity through visual arts, music, theater, and literature.',
    fullDesc: 'The Arts & Humanities program encourages creative expression and critical thinking. Students explore various art forms, develop their unique voice, and showcase their work in galleries and performances throughout the year.',
    features: [
      'Visual arts: painting, sculpture, digital art',
      'Performing arts: theater, dance, music',
      'Creative writing and journalism',
      'Art gallery exhibitions',
      'Annual theater productions',
    ],
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=500&fit=crop',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'math',
    icon: Calculator,
    title: 'Mathematics',
    shortDesc: 'Build strong analytical skills from algebra to advanced calculus.',
    fullDesc: 'Our Mathematics program develops logical thinking and problem-solving skills. From foundational concepts to advanced topics, students are challenged to think critically and apply mathematical principles to real-world situations.',
    features: [
      'AP Calculus and Statistics',
      'Math competition teams',
      'Tutoring and peer mentoring',
      'Real-world application projects',
      'College preparation focus',
    ],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'literature',
    icon: BookOpen,
    title: 'English & Literature',
    shortDesc: 'Develop communication skills and appreciation for great works.',
    fullDesc: 'The English & Literature program focuses on reading comprehension, writing proficiency, and critical analysis. Students explore classic and contemporary literature while developing their own voice as writers.',
    features: [
      'AP English Language and Literature',
      'Creative writing workshops',
      'Debate and public speaking',
      'Literary magazine publication',
      'Author visits and book clubs',
    ],
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=500&fit=crop',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'languages',
    icon: Globe,
    title: 'World Languages',
    shortDesc: 'Become a global citizen through multilingual proficiency.',
    fullDesc: 'Our World Languages program offers instruction in Spanish, French, Mandarin, and Latin. Students develop cultural awareness and communication skills that prepare them for an interconnected world.',
    features: [
      'Spanish, French, Mandarin, Latin',
      'Study abroad opportunities',
      'Cultural immersion events',
      'Language clubs and conversation groups',
      'AP Language courses',
    ],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=500&fit=crop',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'music',
    icon: Music,
    title: 'Music & Performing Arts',
    shortDesc: 'Express yourself through instrumental, vocal, and theatrical performance.',
    fullDesc: 'The Music & Performing Arts program offers opportunities in band, orchestra, choir, and theater. Students perform in concerts, musicals, and competitions throughout the year.',
    features: [
      'Band, orchestra, and choir',
      'Private music lessons',
      'Annual musical productions',
      'Regional competitions',
      'Recording studio access',
    ],
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&h=500&fit=crop',
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'tech',
    icon: Cpu,
    title: 'Computer Science',
    shortDesc: 'Learn coding, AI, and digital skills for the future.',
    fullDesc: 'Our Computer Science program teaches programming fundamentals, web development, and artificial intelligence. Students build real projects and prepare for careers in technology.',
    features: [
      'Python, JavaScript, Java programming',
      'Web and app development',
      'AI and machine learning basics',
      'Cybersecurity fundamentals',
      'Hackathons and coding competitions',
    ],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'health',
    icon: Heart,
    title: 'Health & Wellness',
    shortDesc: 'Promote physical and mental wellbeing through education.',
    fullDesc: 'The Health & Wellness program educates students on nutrition, fitness, mental health, and healthy lifestyle choices. We emphasize holistic wellbeing for lifelong success.',
    features: [
      'Health education curriculum',
      'Nutrition and cooking classes',
      'Mindfulness and stress management',
      'Fitness and exercise programs',
      'Counseling support services',
    ],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=500&fit=crop',
    color: 'from-red-500 to-pink-500',
  },
  {
    id: 'sports',
    icon: Dumbbell,
    title: 'Physical Education',
    shortDesc: 'Build fitness, teamwork, and sportsmanship through athletics.',
    fullDesc: 'Our Physical Education program offers a variety of sports and fitness activities. Students develop physical skills, learn teamwork, and understand the importance of an active lifestyle.',
    features: [
      'Team sports: basketball, soccer, volleyball',
      'Individual sports: tennis, swimming, track',
      'Fitness and weight training',
      'Competitive athletics teams',
      'Health and nutrition education',
    ],
    image: 'https://images.unsplash.com/photo-1461896836934- voices-of-a-generation?w=800&h=500&fit=crop',
    color: 'from-yellow-500 to-amber-500',
  },
];

// Program Card Component
function ProgramCard({ program, index, isVisible }: { program: typeof programs[0]; index: number; isVisible: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`group glass-card overflow-hidden transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
        <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center`}>
          <program.icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
        <p className="text-muted-foreground mb-4">{program.shortDesc}</p>
        
        {isExpanded && (
          <div className="mb-4 animate-fade-in">
            <p className="text-white/80 mb-4">{program.fullDesc}</p>
            <ul className="space-y-2">
              {program.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center text-indigo-500 hover:text-indigo-400 transition-colors text-sm font-medium"
        >
          {isExpanded ? 'Show Less' : 'Learn More'}
          <ArrowRight className={`ml-2 w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
        </button>
      </div>
    </div>
  );
}

// Curriculum Overview Section
function CurriculumOverview() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const levels = [
    {
      grade: 'Elementary',
      ages: 'Ages 5-10',
      description: 'Foundation building with focus on literacy, numeracy, and social skills.',
      subjects: ['Reading & Writing', 'Mathematics', 'Science Basics', 'Art & Music', 'Physical Education'],
    },
    {
      grade: 'Middle School',
      ages: 'Ages 11-13',
      description: 'Expanded curriculum with introduction to specialized subjects.',
      subjects: ['Advanced Math', 'Literature', 'Laboratory Sciences', 'World History', 'Foreign Languages'],
    },
    {
      grade: 'High School',
      ages: 'Ages 14-18',
      description: 'College preparatory program with AP courses and electives.',
      subjects: ['AP Courses', 'STEM Tracks', 'Arts Electives', 'College Counseling', 'Internships'],
    },
  ];

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Academic Structure
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Curriculum <span className="text-gradient">Overview</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our comprehensive curriculum is designed to challenge and inspire students at every level.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {levels.map((level, index) => (
            <div
              key={index}
              className={`glass-card p-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{level.grade}</h3>
                  <p className="text-indigo-500 text-sm">{level.ages}</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6">{level.description}</p>
              <ul className="space-y-3">
                {level.subjects.map((subject, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    {subject}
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

// Academic Stats Section
function AcademicStats() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const stats = [
    { icon: Award, value: '95%', label: 'College Acceptance Rate' },
    { icon: Users, value: '15:1', label: 'Student-Teacher Ratio' },
    { icon: Clock, value: '25+', label: 'AP Courses Offered' },
    { icon: BookOpen, value: '50+', label: 'Elective Courses' },
  ];

  return (
    <section ref={ref} className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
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
            Start Your Academic Journey
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Explore our programs and discover how Horizon Academy can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button
                size="lg"
                className="bg-gradient-primary hover:opacity-90 text-white rounded-full px-8 py-6 text-lg"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg"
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
          Academic <span className="text-gradient">Programs</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover our diverse range of programs designed to challenge, inspire, and prepare students for success.
        </p>
      </div>
    </section>
  );
}

// Main Academics Component
export function Academics() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <AcademicStats />
      
      {/* Programs Grid */}
      <section ref={ref} className="py-24 relative">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Offerings
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Explore Our <span className="text-gradient">Programs</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ProgramCard
                key={program.id}
                program={program}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </section>

      <CurriculumOverview />
      <CTASection />
    </div>
  );
}
