import { useEffect, useRef, useState } from 'react';
import { 
  Mail, GraduationCap, Search,
  Filter, ChevronDown, Star
} from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Faculty Data
const facultyMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    role: 'Head of Science Department',
    subject: 'Physics & Chemistry',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    bio: 'Dr. Mitchell holds a Ph.D. in Physics from MIT and has 15 years of teaching experience. She leads our award-winning robotics program.',
    education: 'Ph.D. Physics, MIT',
    awards: ['Excellence in Teaching Award 2022', 'National Science Teacher of the Year'],
    email: 's.mitchell@horizonacademy.edu',
  },
  {
    id: 2,
    name: 'James Rodriguez',
    role: 'Mathematics Chair',
    subject: 'Advanced Mathematics',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    bio: 'Mr. Rodriguez specializes in calculus and statistics. His students consistently achieve top scores on AP exams.',
    education: 'M.S. Mathematics, Stanford',
    awards: ['AP Excellence Award', 'Math Olympiad Coach of the Year'],
    email: 'j.rodriguez@horizonacademy.edu',
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'English Department Head',
    subject: 'Literature & Writing',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    bio: 'Ms. Chen is a published author who brings her passion for literature to the classroom. She directs our creative writing program.',
    education: 'M.F.A. Creative Writing, Iowa',
    awards: ['Distinguished Educator Award', 'Literary Magazine Advisor Excellence'],
    email: 'e.chen@horizonacademy.edu',
  },
  {
    id: 4,
    name: 'Michael Thompson',
    role: 'Athletic Director',
    subject: 'Physical Education',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Coach Thompson is a former professional athlete who brings his competitive experience to our sports programs.',
    education: 'B.S. Kinesiology, UCLA',
    awards: ['Coach of the Year 2023', 'Regional Athletic Director Award'],
    email: 'm.thompson@horizonacademy.edu',
  },
  {
    id: 5,
    name: 'Dr. Aisha Patel',
    role: 'Computer Science Lead',
    subject: 'Computer Science & AI',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    bio: 'Dr. Patel worked at Google before transitioning to education. She leads our AI and machine learning initiatives.',
    education: 'Ph.D. Computer Science, CMU',
    awards: ['Innovation in Education Award', 'STEM Leadership Award'],
    email: 'a.patel@horizonacademy.edu',
  },
  {
    id: 6,
    name: 'David Kim',
    role: 'Art Department Chair',
    subject: 'Visual Arts & Design',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    bio: 'Mr. Kim is an accomplished artist whose work has been exhibited internationally. He inspires creativity in every student.',
    education: 'M.F.A. Fine Arts, RISD',
    awards: ['Arts Educator of the Year', 'Community Arts Leadership Award'],
    email: 'd.kim@horizonacademy.edu',
  },
  {
    id: 7,
    name: 'Lisa Anderson',
    role: 'Music Director',
    subject: 'Music & Orchestra',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    bio: 'Ms. Anderson is a classically trained violinist who has performed with major orchestras. She leads our award-winning music program.',
    education: 'M.M. Music Performance, Juilliard',
    awards: ['Music Education Excellence Award', 'Orchestra Director of the Year'],
    email: 'l.anderson@horizonacademy.edu',
  },
  {
    id: 8,
    name: 'Dr. Robert Williams',
    role: 'History Department Head',
    subject: 'World History & Government',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    bio: 'Dr. Williams is a historian specializing in 20th-century politics. He makes history come alive through interactive lessons.',
    education: 'Ph.D. History, Yale',
    awards: ['History Teacher of the Year', 'Civic Education Leadership Award'],
    email: 'r.williams@horizonacademy.edu',
  },
  {
    id: 9,
    name: 'Maria Garcia',
    role: 'World Languages Chair',
    subject: 'Spanish & French',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Sra. Garcia is a native Spanish speaker who has taught languages for 20 years. She leads our study abroad programs.',
    education: 'M.A. Linguistics, Georgetown',
    awards: ['Language Teacher Excellence Award', 'Cultural Ambassador Award'],
    email: 'm.garcia@horizonacademy.edu',
  },
  {
    id: 10,
    name: 'Dr. Jennifer Liu',
    role: 'Biology Lead',
    subject: 'Biology & Environmental Science',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop',
    bio: 'Dr. Liu is a marine biologist who brings real-world research experience to her classroom. She leads our environmental club.',
    education: 'Ph.D. Marine Biology, Scripps',
    awards: ['Environmental Educator Award', 'Research Mentor Excellence'],
    email: 'j.liu@horizonacademy.edu',
  },
  {
    id: 11,
    name: 'Christopher Brown',
    role: 'Theater Director',
    subject: 'Drama & Performing Arts',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    bio: 'Mr. Brown is a professional actor and director who has worked on Broadway. He directs our annual musical productions.',
    education: 'M.F.A. Theater, NYU Tisch',
    awards: ['Theater Director of the Year', 'Excellence in Arts Education'],
    email: 'c.brown@horizonacademy.edu',
  },
  {
    id: 12,
    name: 'Amanda Foster',
    role: 'Counseling Director',
    subject: 'Student Counseling',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
    bio: 'Ms. Foster provides comprehensive counseling services, helping students navigate academic and personal challenges.',
    education: 'M.Ed. School Counseling, Columbia',
    awards: ['Counselor of the Year', 'Student Support Excellence Award'],
    email: 'a.foster@horizonacademy.edu',
  },
];

// Departments
const departments = [
  { name: 'All Departments', value: 'all' },
  { name: 'Science', value: 'Science' },
  { name: 'Mathematics', value: 'Mathematics' },
  { name: 'English', value: 'English' },
  { name: 'Arts', value: 'Art' },
  { name: 'Music', value: 'Music' },
  { name: 'Physical Education', value: 'Physical' },
  { name: 'Technology', value: 'Computer' },
  { name: 'Languages', value: 'Language' },
  { name: 'History', value: 'History' },
];

// Faculty Card Component
function FacultyCard({ member, index, isVisible }: { member: typeof facultyMembers[0]; index: number; isVisible: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`group glass-card overflow-hidden transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="relative">
        <div className="aspect-square overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
        
        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <a
            href={`mailto:${member.email}`}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        {/* Basic Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
          <p className="text-indigo-400 text-sm font-medium">{member.role}</p>
          <p className="text-white/60 text-sm">{member.subject}</p>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-6 border-t border-white/10 animate-fade-in">
          <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
          
          <div className="mb-4">
            <div className="flex items-center gap-2 text-sm text-white/80 mb-2">
              <GraduationCap className="w-4 h-4 text-indigo-500" />
              {member.education}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-white text-sm font-medium mb-2">Awards & Recognition</p>
            <ul className="space-y-1">
              {member.awards.map((award, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  {award}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`mailto:${member.email}`}
            className="inline-flex items-center text-indigo-500 hover:text-indigo-400 text-sm"
          >
            <Mail className="w-4 h-4 mr-2" />
            {member.email}
          </a>
        </div>
      )}

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full py-3 text-center text-sm text-muted-foreground hover:text-white border-t border-white/5 transition-colors"
      >
        {isExpanded ? 'Show Less' : 'View Profile'}
      </button>
    </div>
  );
}

// Stats Section
function StatsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const stats = [
    { value: '85+', label: 'Faculty Members' },
    { value: '75%', label: 'Hold Advanced Degrees' },
    { value: '12', label: 'Years Average Experience' },
    { value: '15:1', label: 'Student-Teacher Ratio' },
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
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Faculty Grid Section
function FacultyGrid() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredFaculty = facultyMembers.filter((member) => {
    const matchesSearch = 
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = 
      selectedDepartment === 'all' || 
      member.subject.includes(selectedDepartment) ||
      member.role.includes(selectedDepartment);
    
    return matchesSearch && matchesDepartment;
  });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Educators
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Meet Our <span className="text-gradient">Faculty</span>
            </h2>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search faculty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors w-full sm:w-64"
              />
            </div>

            {/* Department Filter */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors w-full sm:w-48"
              >
                <Filter className="w-5 h-5" />
                <span className="flex-1 text-left">
                  {departments.find(d => d.value === selectedDepartment)?.name}
                </span>
                <ChevronDown className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 py-2 rounded-xl bg-navy-800 border border-white/10 shadow-xl z-20">
                  {departments.map((dept) => (
                    <button
                      key={dept.value}
                      onClick={() => {
                        setSelectedDepartment(dept.value);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                        selectedDepartment === dept.value
                          ? 'bg-indigo-500/20 text-indigo-400'
                          : 'text-white hover:bg-white/5'
                      }`}
                    >
                      {dept.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-muted-foreground mb-8">
          Showing {filteredFaculty.length} of {facultyMembers.length} faculty members
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFaculty.map((member, index) => (
            <FacultyCard
              key={member.id}
              member={member}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredFaculty.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No faculty found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}

// Join Our Team Section
function JoinTeamSection() {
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
            Join Our <span className="text-gradient">Team</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            We're always looking for passionate educators who want to make a difference. 
            Explore career opportunities at Horizon Academy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:careers@horizonacademy.edu"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-primary text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Mail className="w-5 h-5" />
              View Open Positions
            </a>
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
          Our <span className="text-gradient">Faculty</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Meet our dedicated team of educators who inspire, challenge, and support our students every day.
        </p>
      </div>
    </section>
  );
}

// Main Faculty Component
export function Faculty() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <StatsSection />
      <FacultyGrid />
      <JoinTeamSection />
    </div>
  );
}
