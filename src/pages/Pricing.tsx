import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, X, Star, Users, Building, Heart } from 'lucide-react';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Parent',
      price: 'Free',
      period: 'Forever',
      description: 'Perfect for individual families getting started',
      icon: <Heart className="h-8 w-8 text-pink-600" />,
      color: 'pink',
      features: [
        'Real-time progress dashboard',
        'Secure messaging with therapy team',
        'Basic adaptive learning tools',
        'Physical therapy session reminders',
        'Mobile app access',
        'Email support'
      ],
      limitations: [
        'Limited to 1 child',
        'Basic motor skills tracking only',
        'No offline mode',
        'Standard support'
      ],
      cta: 'Get Started Free',
      ctaLink: '/signup',
      popular: false
    },
    {
      name: 'Parent Premium',
      price: '$9.99',
      period: 'per month',
      description: 'Enhanced features for engaged families',
      icon: <Users className="h-8 w-8 text-blue-600" />,
      color: 'blue',
      features: [
        'Everything in Parent plan',
        'Advanced physical therapy modules',
        'Detailed motor skills analytics',
        'Offline learning mode',
        'Priority support',
        'Adaptive learning paths',
        'Family collaboration tools',
        'Export therapy progress reports'
      ],
      limitations: [
        'Limited to 3 children',
        'No custom integrations'
      ],
      cta: 'Start Free Trial',
      ctaLink: '/signup?plan=premium',
      popular: true
    },
    {
      name: 'School District',
      price: '$4.99',
      period: 'per student/month',
      description: 'Comprehensive solution for schools and districts',
      icon: <Building className="h-8 w-8 text-green-600" />,
      color: 'green',
      features: [
        'Complete adaptive IEP management',
        'Compliance reporting (IDEA, 504)',
        'Multi-school support',
        'Specialized staff training & support',
        'Assistive tech integrations',
        'Advanced motor skills analytics',
        'Bulk user management',
        'Dedicated account manager',
        'SLA guarantee (99.9% uptime)',
        'Custom branding options'
      ],
      limitations: [],
      cta: 'Contact Sales',
      ctaLink: '/contact',
      popular: false
    }
  ];

  const faqs = [
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! Parent Premium comes with a 30-day free trial. School districts can request a custom trial period during our demo process.'
    },
    {
      question: 'How does billing work for schools?',
      answer: 'School districts are billed annually based on enrolled student count. We offer volume discounts for larger districts and flexible payment terms.'
    },
    {
      question: 'Is my data secure and compliant?',
      answer: 'Absolutely. We are COPPA and HIPAA compliant, with enterprise-grade security. All data is encrypted in transit and at rest.'
    },
    {
      question: 'Can I switch plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle.'
    },
    {
      question: 'Do you offer discounts for nonprofits?',
      answer: 'Yes, we offer special pricing for qualified nonprofit organizations and Title I schools. Contact our sales team for details.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer email support for all users, priority support for Premium users, and dedicated account management for school districts.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that works best for your family or school. 
              All plans include our core accessibility features and COPPA/HIPAA compliance.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg border-2 ${
                plan.popular 
                  ? 'border-blue-500 relative' 
                  : 'border-gray-200'
              } p-8 hover:shadow-xl transition-shadow`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {plan.price}
                  {plan.period !== 'Forever' && (
                    <span className="text-lg text-gray-500">/{plan.period}</span>
                  )}
                </div>
                {plan.period === 'Forever' && (
                  <p className="text-gray-500">No credit card required</p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
                {plan.limitations.map((limitation, limitIndex) => (
                  <li key={limitIndex} className="flex items-start gap-3">
                    <X className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-500">{limitation}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.ctaLink}
                className={`w-full py-3 px-6 rounded-lg font-semibold text-center block transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : plan.color === 'green'
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Enterprise Section */}
        <div className="mt-16 bg-gray-900 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Enterprise & State Contracts</h3>
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Need a custom solution for your state, large district, or organization? 
            We offer enterprise packages with custom integrations, dedicated support, 
            and volume pricing for 10,000+ students.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Enterprise Sales
            </Link>
            <Link
              to="/demo"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              Schedule Demo
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of families and schools already using InclusiveEd to create better outcomes for students with disabilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};