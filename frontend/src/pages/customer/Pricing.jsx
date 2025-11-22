import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/Tabs';
import { Switch } from '../ui/Switch';
import { motion } from "framer-motion";

import { Check, X, Zap,Wrench,Sparkles,Hammer,Settings,PaintBucket,Phone,Calendar,Award} from 'lucide-react';

export default function PricingPage({ onNavigateToBooking }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [checked , setChecked] = useState(false);

  const membershipPlans = [
    {
      name: 'Basic',
      description: 'Perfect for occasional home maintenance',
      monthlyPrice: 9.99,
      annualPrice: 99.99,
      color: 'from-gray-500 to-gray-600',
      features: [
        'Access to verified professionals',
        'Standard booking (48hr notice)',
        'Basic customer support',
        '5% discount on services',
        'Service history tracking'
      ],
      limitations: [
        'No priority booking',
        'Limited customer support hours',
        'No emergency services'
      ]
    },
    {
      name: 'Premium',
      description: 'Ideal for homeowners with regular maintenance needs',
      monthlyPrice: 19.99,
      annualPrice: 199.99,
      color: 'from-purple-500 to-violet-500',
      popular: true,
      features: [
        'All Basic features',
        'Priority booking (24hr notice)',
        '24/7 customer support',
        '15% discount on services',
        'Free service consultations',
        'Quality guarantee',
        'Flexible rescheduling'
      ],
      limitations: [
        'Emergency services at additional cost'
      ]
    },
    {
      name: 'Elite',
      description: 'Complete coverage for property managers & busy professionals',
      monthlyPrice: 39.99,
      annualPrice: 399.99,
      color: 'from-red-500 to-orange-500',
      features: [
        'All Premium features',
        'Emergency services included',
        'Instant booking (2hr response)',
        '25% discount on services',
        'Dedicated account manager',
        'Unlimited service consultations',
        'Premium professional access',
        'Same-day service guarantee'
      ],
      limitations: []
    }
  ];

  const serviceRates = [
    {
      service: 'Plumbing',
      icon: Wrench,
      baseRate: 75,
      emergencyRate: 120,
      color: 'bg-blue-100 text-blue-600',
      description: 'Leak repairs, pipe installation, fixture maintenance'
    },
    {
      service: 'Electrical',
      icon: Zap,
      baseRate: 85,
      emergencyRate: 135,
      color: 'bg-yellow-100 text-yellow-600',
      description: 'Wiring, outlets, lighting, electrical troubleshooting'
    },
    {
      service: 'Cleaning',
      icon: Sparkles,
      baseRate: 60,
      emergencyRate: 90,
      color: 'bg-purple-100 text-purple-600',
      description: 'Deep cleaning, regular maintenance, specialized cleaning'
    },
    {
      service: 'Carpentry',
      icon: Hammer,
      baseRate: 90,
      emergencyRate: 140,
      color: 'bg-orange-100 text-orange-600',
      description: 'Furniture repair, custom woodwork, installations'
    },
    {
      service: 'Appliance Repair',
      icon: Settings,
      baseRate: 95,
      emergencyRate: 150,
      color: 'bg-green-100 text-green-600',
      description: 'Refrigerator, washer, dryer, dishwasher repairs'
    },
    {
      service: 'Painting',
      icon: PaintBucket,
      baseRate: 80,
      emergencyRate: 125,
      color: 'bg-pink-100 text-pink-600',
      description: 'Interior/exterior painting, touch-ups, color consultation'
    }
  ];

  const additionalServices = [
    {
      name: 'Emergency Call-out Fee',
      price: 50,
      description: 'Additional charge for same-day emergency services'
    },
    {
      name: 'Weekend Service',
      price: 25,
      description: 'Surcharge for services on weekends'
    },
    {
      name: 'After Hours (6PM-8AM)',
      price: 35,
      description: 'Additional charge for services outside business hours'
    },
    {
      name: 'Material Markup',
      price: '15%',
      description: 'Standard markup on materials and parts'
    },
    {
      name: 'Travel Fee (>25 miles)',
      price: '$2/mile',
      description: 'Additional charge for services beyond 25-mile radius'
    }
  ];

  const getPrice = (plan) => {
    return isAnnual ? plan.annualPrice : plan.monthlyPrice;
  };

  const getSavings = (plan) => {
    const monthlyTotal = plan.monthlyPrice * 12;
    const savings = monthlyTotal - plan.annualPrice;
    return Math.round(savings);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-violet-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Transparent Pricing
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, no surprises - just quality home services at fair prices.
            </p>
            
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`font-medium ${!isAnnual ? 'text-purple-600' : 'text-gray-600'}`}>Monthly</span>
             <button
  type="button"
  role="switch"
  aria-checked={isAnnual}
  onClick={() => setIsAnnual(!isAnnual)}
  className={`relative inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors outline-none
    ${isAnnual ? "bg-purple-600" : "bg-gray-300"}
  `}
>
  <span
    className={`pointer-events-none block size-4 rounded-full bg-white shadow transform transition-transform
      ${isAnnual ? "translate-x-[calc(100%-2px)]" : "translate-x-0"}`}
  />
</button>

              {/* <Switch 
                checked={isAnnual} 
                onCheckedChange={setIsAnnual}
                className="data-[state=checked]:bg-purple-600"
              /> */}
              <span className={`font-medium ${isAnnual ? 'text-purple-600' : 'text-gray-600'}`}>Annual</span>
              <span className="bg-green-100 p-1 text-green-700 rounded-xl">
                Save up to 17%
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Membership Plans</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get exclusive benefits and discounts with our membership plans
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {membershipPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative ${plan.popular ? 'scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-4 py-1 rounded-2xl">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <Card className={`border-0 shadow-lg rounded-2xl h-full ${
                  plan.popular ? 'ring-2 ring-purple-500 shadow-2xl' : ''
                }`}>
                  <CardHeader className="text-center pb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                    <p className="text-gray-600">{plan.description}</p>
                    
                    <div className="mt-6">
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-gray-900">${getPrice(plan)}</span>
                        <span className="text-gray-600 ml-1">/{isAnnual ? 'year' : 'month'}</span>
                      </div>
                      {isAnnual && (
                        <p className="text-green-600 text-sm mt-2">
                          Save ${getSavings(plan)} per year
                        </p>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
                      <ul className="space-y-2">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {plan.limitations.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Limitations</h4>
                        <ul className="space-y-2">
                          {plan.limitations.map((limitation, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <X className="w-4 h-4 text-red-500" />
                              <span className="text-gray-600 text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <button 
                      onClick={onNavigateToBooking}
                      className={`w-full rounded-xl py-3 ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white' 
                          : 'bg-gray-900 hover:bg-gray-800 text-white'
                      }`}
                    >
                      Choose {plan.name}
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Rates */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Service Rates</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Transparent hourly rates for all our professional services
            </p>
          </div>
          
          <Tabs defaultValue="standard" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 max-w-md mx-auto">
              <TabsTrigger value="standard" className="rounded-xl">Standard Rates</TabsTrigger>
              <TabsTrigger value="emergency" className="rounded-xl">Emergency Rates</TabsTrigger>
            </TabsList>
            
            <TabsContent value="standard">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceRates.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all">
                        <CardContent className="p-6">
                          <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <h3 className="font-bold text-gray-900 mb-2">{service.service}</h3>
                          <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-2xl font-bold text-gray-900">${service.baseRate}</span>
                            <span className="text-gray-600">/hour</span>
                          </div>
                          <div className="mt-4 text-xs text-gray-500">
                            Minimum 2 hours • Materials extra
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="emergency">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceRates.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="border-2 border-red-200 shadow-lg rounded-2xl hover:shadow-xl transition-all bg-gradient-to-br from-red-50 to-orange-50">
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-2 mb-4">
                            <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <span variant="destructive" className="bg-red-500 text-white rounded-xl">
                              Emergency
                            </span>
                          </div>
                          <h3 className="font-bold text-gray-900 mb-2">{service.service}</h3>
                          <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-2xl font-bold text-red-600">${service.emergencyRate}</span>
                            <span className="text-gray-600">/hour</span>
                          </div>
                          <div className="mt-4 text-xs text-gray-500">
                            Same-day service • 2 hour response
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Additional Fees */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Additional Fees</h2>
            <p className="text-lg text-gray-600">
              Complete transparency on all potential additional charges
            </p>
          </div>
          
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                {additionalServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex justify-between items-center py-4 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                    <div className="font-bold text-lg text-gray-900 ml-4">
                      {typeof service.price === 'string' ? service.price : `$${service.price}`}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-violet-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing FAQs</h2>
            <p className="text-lg text-gray-600">
              Common questions about our pricing and billing
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-lg rounded-2xl h-full">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3">How is billing calculated?</h3>
                  <p className="text-gray-600 text-sm">
                    We charge hourly rates with a 2-hour minimum. You pay for actual time worked, rounded to the nearest 15-minute increment.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg rounded-2xl h-full">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3">Are materials included?</h3>
                  <p className="text-gray-600 text-sm">
                    Materials are charged separately with a standard 15% markup. You'll receive an itemized quote before any materials are purchased.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-lg rounded-2xl h-full">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3">Can I cancel my membership?</h3>
                  <p className="text-gray-600 text-sm">
                    Yes, you can cancel anytime. Monthly plans cancel immediately, annual plans continue until the end of your billing period.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg rounded-2xl h-full">
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3">What payment methods do you accept?</h3>
                  <p className="text-gray-600 text-sm">
                    We accept all major credit cards, PayPal, and bank transfers. Payment is due upon completion of service.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-purple-100">
              Choose your plan and start booking quality home services today. No setup fees, no long-term contracts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={onNavigateToBooking}
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-2xl text-lg shadow-2xl"
              >
                Start Booking Now
                <Calendar className="w-5 h-5 ml-2" />
              </button>
              <button 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-2xl text-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call for Custom Quote
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}