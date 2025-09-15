import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  Shield, 
  Heart,
  CheckCircle,
  Star,
  ArrowRight,
  Play
} from 'lucide-react';

export const Landing: React.FC = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Adaptive IEP Management",
      description: "Specialized IEP tracking for physical disabilities including mobility goals, assistive technology needs, and accessibility accommodations."
    },
    {
      icon: <BookOpen className="h-8 w-8 text-green-600" />,
      title: "Assistive Learning Tools",
      description: "Switch-activated games, eye-tracking interfaces, voice control, and motor-skill adapted activities designed for physical limitations."
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-purple-600" />,
      title: "Therapy Team Communication",
      description: "Connect physical therapists, occupational therapists, teachers, and families with secure messaging and progress sharing."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-600" />,
      title: "Motor Skills Tracking",
      description: "Detailed progress monitoring for fine/gross motor skills, mobility improvements, and assistive device proficiency."
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: "Accessibility Compliance",
      description: "Full ADA, Section 504, and WCAG 2.1 AA compliance with specialized accommodations for physical disabilities."
    },
    {
      icon: <Heart className="h-8 w-8 text-pink-600" />,
      title: "Adaptive Equipment Support",
      description: "Integration guides for wheelchairs, communication devices, adaptive keyboards, and other assistive technologies."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Special Education Director",
      school: "Lincoln Elementary",
      content: "InclusiveEd has revolutionized how we support our physically challenged students. The assistive technology integration and motor skills tracking have improved outcomes dramatically.",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Jennifer Martinez",
      role: "Parent",
      school: "Mother of Emma (Grade 4, Spina Bifida)",
      content: "The adaptive learning tools work perfectly with Emma's wheelchair setup. Her physical therapist can track her progress remotely, and the switch-activated games keep her engaged.",
      avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Physical Therapist",
      school: "Children's Rehabilitation Center",
      content: "The motor skills tracking and adaptive exercise modules are game-changers. I can monitor my students' progress between sessions and adjust therapy plans in real-time.",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-8 animate-fade-in">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse"></span>
              Trusted by 500+ schools nationwide
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Empowering
              <span className="text-primary-600"> Physically Challenged </span>
              Students
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
              Specialized education platform designed for students with physical disabilities. 
              Adaptive learning tools, assistive technology integration, and comprehensive support for mobility, motor skills, and independence.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/signup"
                className="group bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center gap-3">
                <Play className="h-5 w-5" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Image/Video Placeholder */}
          <div className="relative max-w-6xl mx-auto animate-fade-in">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <img
                src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Students learning with technology"
                className="w-full h-80 lg:h-96 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Everything You Need for Inclusive Education
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Comprehensive tools designed specifically for special education professionals, parents, and students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-soft border border-gray-100 hover:shadow-lg hover:border-primary-200 transition-all duration-300 transform hover:-translate-y-1">
                <div className="mb-6 p-3 bg-primary-50 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Choose the plan that works best for your school or family. All plans include our core accessibility features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Parent Plan */}
            <div className="bg-white rounded-2xl shadow-soft p-8 border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Parent</h3>
                <p className="text-gray-600 mb-6">For individual families</p>
                <div className="text-4xl font-bold text-gray-900 mb-3">
                  Free
                </div>
                <p className="text-gray-500">Forever</p>
              </div>
              <ul className="space-y-5 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Real-time progress dashboard</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Secure messaging with teachers</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Basic learning resources</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>IEP meeting reminders</span>
                </li>
              </ul>
              <Link
                to="/signup"
                className="w-full bg-gray-100 text-gray-800 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors text-center block"
              >
                Get Started Free
              </Link>
            </div>

            {/* Parent Premium Plan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-primary-500 relative transform scale-105">
              <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Most Popular
                </span>
              </div>
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Parent Premium</h3>
                <p className="text-gray-600 mb-6">Enhanced family features</p>
                <div className="text-4xl font-bold text-gray-900 mb-3">
                  $9.99
                  <span className="text-xl text-gray-500">/month</span>
                </div>
                <p className="text-gray-500">Per family</p>
              </div>
              <ul className="space-y-5 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Everything in Parent plan</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Advanced therapy modules</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Detailed progress analytics</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Offline learning mode</span>
                </li>
              </ul>
              <Link
                to="/signup"
                className="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition-all duration-300 text-center block shadow-lg"
              >
                Start Free Trial
              </Link>
            </div>

            {/* School Plan */}
            <div className="bg-white rounded-2xl shadow-soft p-8 border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">School District</h3>
                <p className="text-gray-600 mb-6">For schools and districts</p>
                <div className="text-4xl font-bold text-gray-900 mb-3">
                  $4.99
                  <span className="text-xl text-gray-500">/student/month</span>
                </div>
                <p className="text-gray-500">Billed annually</p>
              </div>
              <ul className="space-y-5 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Complete IEP management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Compliance reporting</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Multi-school support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Teacher training & support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-500" />
                  <span>Custom integrations</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="w-full bg-gray-800 text-white py-3 rounded-xl font-semibold hover:bg-gray-900 transition-colors text-center block"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Trusted by Educators and Families
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              See how InclusiveEd is making a difference in schools and homes across the country.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-8 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-5">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <p className="text-sm text-gray-500">{testimonial.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-600 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Empower Physically Challenged Students?
          </h2>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto mb-12">
            Join hundreds of schools and families using InclusiveEd to provide specialized support for students with physical disabilities and mobility challenges.
          </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/signup"
                className="bg-white text-primary-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              Start Your Free Trial
            </Link>
            <Link
              to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Schedule a Demo
            </Link>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
};