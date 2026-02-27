import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Lock, Mail, Eye, EyeOff, ArrowRight,
  BookOpen, Calendar, FileText, MessageSquare, Bell,
  AlertCircle, User, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';

// Portal Features
const portalFeatures = [
  {
    icon: BookOpen,
    title: 'Academic Records',
    description: 'View grades, transcripts, and academic progress reports.',
  },
  {
    icon: Calendar,
    title: 'Class Schedule',
    description: 'Access your daily and weekly class schedules.',
  },
  {
    icon: FileText,
    title: 'Assignments',
    description: 'Submit assignments and track due dates.',
  },
  {
    icon: MessageSquare,
    title: 'Communication',
    description: 'Message teachers and staff directly.',
  },
  {
    icon: Bell,
    title: 'Announcements',
    description: 'Stay updated with school news and alerts.',
  },
  {
    icon: Shield,
    title: 'Secure Access',
    description: 'Your data is protected with enterprise-grade security.',
  },
];

// Login Form Component
function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'student',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Demo credentials check
    if (formData.email === 'demo@horizonacademy.edu' && formData.password === 'demo123') {
      setError('');
      // In a real app, this would redirect to the dashboard
      alert('Welcome to Horizon Academy Portal! (Demo Mode)');
    } else {
      setError('Invalid credentials. Try demo@horizonacademy.edu / demo123');
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="glass-card p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-muted-foreground">Sign in to access your portal</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, userType: 'student' }))}
            className={`p-4 rounded-xl border transition-all ${
              formData.userType === 'student'
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <User className={`w-6 h-6 mx-auto mb-2 ${formData.userType === 'student' ? 'text-indigo-500' : 'text-muted-foreground'}`} />
            <span className={`text-sm font-medium ${formData.userType === 'student' ? 'text-white' : 'text-muted-foreground'}`}>
              Student
            </span>
          </button>
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, userType: 'parent' }))}
            className={`p-4 rounded-xl border transition-all ${
              formData.userType === 'parent'
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-white/10 bg-white/5 hover:bg-white/10'
            }`}
          >
            <User className={`w-6 h-6 mx-auto mb-2 ${formData.userType === 'parent' ? 'text-indigo-500' : 'text-muted-foreground'}`} />
            <span className={`text-sm font-medium ${formData.userType === 'parent' ? 'text-white' : 'text-muted-foreground'}`}>
              Parent
            </span>
          </button>
        </div>

        {/* Email Field */}
        <div className="mb-6">
          <label className="block text-white text-sm font-medium mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@horizonacademy.edu"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="mb-6">
          <label className="block text-white text-sm font-medium mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between mb-8">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 rounded border-white/20 bg-white/5 text-indigo-500 focus:ring-indigo-500"
            />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <a href="#" className="text-sm text-indigo-500 hover:text-indigo-400 transition-colors">
            Forgot password?
          </a>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-primary hover:opacity-90 text-white py-6 rounded-xl text-lg font-medium"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Signing in...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Sign In
              <ArrowRight className="w-5 h-5" />
            </span>
          )}
        </Button>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
          <p className="text-sm text-muted-foreground text-center">
            <span className="text-white font-medium">Demo Credentials:</span><br />
            Email: demo@horizonacademy.edu<br />
            Password: demo123
          </p>
        </div>
      </div>
    </form>
  );
}

// Features Section
function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Portal Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Everything You <span className="text-gradient">Need</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our student and parent portal provides secure access to all the tools and information you need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portalFeatures.map((feature, index) => (
            <div
              key={index}
              className={`glass-card p-8 transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Support Section
function SupportSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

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
            Need <span className="text-gradient">Help?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            If you're having trouble accessing your account or need assistance with the portal, 
            our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@horizonacademy.edu"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-primary text-white font-medium hover:opacity-90 transition-opacity"
            >
              <MessageSquare className="w-5 h-5" />
              Contact Support
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              Visit Help Center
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
          Student & Parent <span className="text-gradient">Portal</span>
        </h1>
        <p className="page-subtitle text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
          Access your academic records, schedules, and school resources all in one place.
        </p>
      </div>
    </section>
  );
}

// Import useScrollAnimation
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Main Portal Component
export function Portal() {
  return (
    <div className="bg-navy-900 min-h-screen">
      <PageHeader />
      
      {/* Login Section */}
      <section className="py-24 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <LoginForm />
          </div>
        </div>
      </section>

      <FeaturesSection />
      <SupportSection />
    </div>
  );
}
