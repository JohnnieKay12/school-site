import { useEffect, useRef, useState } from 'react';
import { 
  Calendar as CalendarIcon, Clock, MapPin, ArrowRight, 
  ChevronLeft, ChevronRight, Users, Star, Bell,
  Filter, Search, GraduationCap, Trophy, Music
} from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import gsap from 'gsap';

// Events Data
const events = [
  {
    id: 1,
    title: 'Annual Science Fair',
    date: '2024-10-15',
    time: '9:00 AM - 4:00 PM',
    location: 'Science Building & Gymnasium',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
    description: 'Students showcase their innovative science projects and compete for prizes. Open to parents and community members.',
    featured: true,
  },
  {
    id: 2,
    title: 'Fall Sports Tournament',
    date: '2024-11-02',
    time: '10:00 AM - 6:00 PM',
    location: 'Athletic Complex',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop',
    description: 'Join us for a day of competitive sports featuring basketball, soccer, and volleyball tournaments.',
    featured: true,
  },
  {
    id: 3,
    title: 'Winter Concert',
    date: '2024-12-10',
    time: '7:00 PM - 9:00 PM',
    location: 'Performing Arts Center',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop',
    description: 'Our orchestra, band, and choir present an evening of classical and contemporary music.',
    featured: true,
  },
  {
    id: 4,
    title: 'Parent-Teacher Conferences',
    date: '2024-10-25',
    time: '3:00 PM - 8:00 PM',
    location: 'Classrooms',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
    description: 'Schedule your one-on-one meeting with teachers to discuss your child\'s progress.',
    featured: false,
  },
  {
    id: 5,
    title: 'Homecoming Dance',
    date: '2024-11-15',
    time: '8:00 PM - 11:00 PM',
    location: 'School Gymnasium',
    category: 'Social',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop',
    description: 'An evening of dancing, fun, and celebration. Theme: "Starry Night".',
    featured: false,
  },
  {
    id: 6,
    title: 'Thanksgiving Food Drive',
    date: '2024-11-18',
    time: 'All Day',
    location: 'Main Lobby',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1588964258146-787046c32910?w=600&h=400&fit=crop',
    description: 'Help us collect non-perishable food items for local families in need.',
    featured: false,
  },
  {
    id: 7,
    title: 'Robotics Competition',
    date: '2024-12-05',
    time: '9:00 AM - 5:00 PM',
    location: 'Innovation Center',
    category: 'Academic',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=600&h=400&fit=crop',
    description: 'Watch our robotics team compete against other schools in this exciting tournament.',
    featured: false,
  },
  {
    id: 8,
    title: 'Art Exhibition Opening',
    date: '2024-11-22',
    time: '6:00 PM - 8:00 PM',
    location: 'Art Gallery',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop',
    description: 'Celebrate the creativity of our students at the opening of the fall art exhibition.',
    featured: false,
  },
];

// Announcements
const announcements = [
  {
    id: 1,
    title: '2024-2025 Registration Now Open',
    date: '2024-09-01',
    priority: 'high',
    content: 'Registration for the upcoming academic year is now open. Early bird discounts available until October 1st.',
  },
  {
    id: 2,
    title: 'New STEM Lab Opening',
    date: '2024-09-15',
    priority: 'medium',
    content: 'We are excited to announce the opening of our new state-of-the-art STEM laboratory next month.',
  },
  {
    id: 3,
    title: 'Winter Break Schedule',
    date: '2024-11-01',
    priority: 'low',
    content: 'Winter break will be from December 23rd to January 6th. Classes resume on January 7th.',
  },
];

// Categories
const categories = [
  { name: 'All', value: 'all', icon: CalendarIcon },
  { name: 'Academic', value: 'Academic', icon: GraduationCap },
  { name: 'Sports', value: 'Sports', icon: Trophy },
  { name: 'Arts', value: 'Arts', icon: Music },
  { name: 'Community', value: 'Community', icon: Users },
  { name: 'Social', value: 'Social', icon: Star },
];

// Featured Events Section
function FeaturedEvents() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const featuredEvents = events.filter(e => e.featured);

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              Don\'t Miss
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Featured <span className="text-gradient">Events</span>
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {featuredEvents.map((event, index) => (
            <div
              key={event.id}
              className={`group relative rounded-3xl overflow-hidden h-96 transition-all duration-700 ${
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
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 px-4 py-1.5 bg-gradient-primary rounded-full">
                <span className="text-white text-sm font-medium">{event.category}</span>
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-4 text-white/70 text-sm mb-3">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="w-4 h-4" />
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {event.time.split(' - ')[0]}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-2">{event.description}</p>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>
                <button className="inline-flex items-center text-indigo-400 hover:text-indigo-300 transition-colors">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Calendar Section
function CalendarSection() {
  const { ref } = useScrollAnimation({ threshold: 0.1 });
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredEvents = events.filter(e => 
    selectedCategory === 'all' || e.category === selectedCategory
  );

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getEventsForDay = (day: number) => {
    return filteredEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.getDate() === day && 
             eventDate.getMonth() === currentDate.getMonth() &&
             eventDate.getFullYear() === currentDate.getFullYear();
    });
  };

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={prevMonth}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextMonth}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-muted-foreground text-sm py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dayEvents = getEventsForDay(day);
                  const hasEvents = dayEvents.length > 0;

                  return (
                    <div
                      key={day}
                      className={`aspect-square rounded-xl p-2 transition-colors ${
                        hasEvents 
                          ? 'bg-indigo-500/20 hover:bg-indigo-500/30 cursor-pointer' 
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <span className={`text-sm ${hasEvents ? 'text-indigo-400 font-medium' : 'text-white'}`}>
                        {day}
                      </span>
                      {hasEvents && (
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 2).map((event, idx) => (
                            <div
                              key={idx}
                              className="text-xs text-white/70 truncate"
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-indigo-400">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Category Filter */}
            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filter by Category
              </h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      selectedCategory === cat.value
                        ? 'bg-gradient-primary text-white'
                        : 'bg-white/5 text-white hover:bg-white/10'
                    }`}
                  >
                    <cat.icon className="w-5 h-5" />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Upcoming Events List */}
            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-4">Upcoming Events</h4>
              <div className="space-y-4">
                {filteredEvents.slice(0, 4).map((event) => (
                  <div key={event.id} className="flex gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-14 h-14 rounded-xl bg-gradient-primary flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs uppercase">
                        {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                      <span className="text-white text-xl font-bold">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <h5 className="text-white font-medium text-sm">{event.title}</h5>
                      <p className="text-muted-foreground text-xs">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// All Events Section
function AllEventsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
              Full Schedule
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              All <span className="text-gradient">Events</span>
            </h2>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors w-full lg:w-80"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-gradient-primary text-white'
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEvents.map((event, index) => (
            <div
              key={event.id}
              className={`group glass-card overflow-hidden transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-primary rounded-full">
                  <span className="text-white text-xs font-medium">{event.category}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-white/60 text-xs mb-3">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3" />
                    {new Date(event.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {event.time.split(' - ')[0]}
                  </span>
                </div>
                <h4 className="text-white font-semibold mb-2 line-clamp-1">{event.title}</h4>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{event.description}</p>
                <div className="flex items-center gap-1 text-white/60 text-xs">
                  <MapPin className="w-3 h-3" />
                  <span className="truncate">{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No events found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}

// Announcements Section
function AnnouncementsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/5 to-transparent pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Stay Informed
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-gradient">Announcements</span>
          </h2>
        </div>

        <div className="space-y-4">
          {announcements.map((announcement, index) => (
            <div
              key={announcement.id}
              className={`glass-card p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  announcement.priority === 'high' 
                    ? 'bg-red-500/20' 
                    : announcement.priority === 'medium'
                    ? 'bg-yellow-500/20'
                    : 'bg-blue-500/20'
                }`}>
                  <Bell className={`w-6 h-6 ${
                    announcement.priority === 'high' 
                      ? 'text-red-500' 
                      : announcement.priority === 'medium'
                      ? 'text-yellow-500'
                      : 'text-blue-500'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-white font-semibold">{announcement.title}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      announcement.priority === 'high' 
                        ? 'bg-red-500/20 text-red-400' 
                        : announcement.priority === 'medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {announcement.priority}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-2">{announcement.content}</p>
                  <p className="text-white/40 text-xs">{announcement.date}</p>
                </div>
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
          School <span className="text-gradient">Events</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Stay up to date with all the exciting events happening at Horizon Academy.
        </p>
      </div>
    </section>
  );
}

// Main Events Component
export function Events() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      <FeaturedEvents />
      <CalendarSection />
      <AllEventsSection />
      <AnnouncementsSection />
    </div>
  );
}
