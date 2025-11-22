import  { useState, useEffect } from 'react';
import { Card, CardContent } from '../ui/Card';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { motion } from "framer-motion";
import { Search,Wrench,Zap,Hammer,SparkleIcon as Sparkles,Settings,PaintBucket,Star,Shield,Clock,CheckCircle,ArrowRight,ArrowLeft,Award,DollarSign,Headphones,Calendar,Users,MapPin,Phone,} from 'lucide-react';
import * as LucideIcons from "lucide-react"; // Import all icons once
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      title: "Trusted Professionals for Your Home Needs",
      subtitle: "Book reliable home services with verified professionals who deliver quality work on time.",
      image: "https://images.unsplash.com/photo-1577897113292-3b95936e5206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhvbWUlMjBzZXJ2aWNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1NjQ5MzMyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Expert Services at Your Fingertips",
      subtitle: "From plumbing to electrical work, connect with skilled professionals in your area.",
      image: "https://images.unsplash.com/photo-1683115097173-f24516d000c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwbWFpbnRlbmFuY2UlMjBwcm9mZXNzaW9uYWxzJTIwdG9vbHN8ZW58MXx8fHwxNzU2NDkzMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "24/7 Support & Affordable Pricing",
      subtitle: "Get instant quotes, emergency services, and round-the-clock customer support.",
      image: "https://images.unsplash.com/photo-1666113604293-d34734339acb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjBzdXBwb3J0JTIwaGFwcHklMjB3b3JrZXJ8ZW58MXx8fHwxNzU2NDkzMzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const services = [
    { name: 'Plumbing', icon: "Wrench", color: 'bg-purple-100 text-purple-600', description: 'Professional plumbing repairs and installations' },
    { name: 'Electrical', icon: "Zap", color: 'bg-violet-100 text-violet-600', description: 'Licensed electrical work and troubleshooting' },
    { name: 'Cleaning', icon: "Sparkles", color: 'bg-fuchsia-100 text-fuchsia-600', description: 'Deep cleaning and maintenance services' },
    { name: 'Carpentry', icon: "Hammer", color: 'bg-indigo-100 text-indigo-600', description: 'Custom woodwork and furniture repair' },
    { name: 'Appliances', icon: "Settings", color: 'bg-purple-100 text-purple-700', description: 'Expert appliance repair and maintenance' },
    { name: 'Painting', icon: "PaintBucket", color: 'bg-violet-100 text-violet-700', description: 'Interior and exterior painting services' },
  ];

  const features = [
    {
      icon: Shield,
      title: "Verified Professionals",
      description: "All service providers are background-checked, licensed, and verified for your safety"
    },
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description: "Transparent, competitive pricing with no hidden fees or surprise charges"
    },
    {
      icon: Clock,
      title: "On-Time Service",
      description: "Punctual professionals who arrive on time and complete work efficiently"
    },
    {
      icon: Headphones,
      title: "24/7 Customer Support",
      description: "Round-the-clock support team ready to help with any questions or concerns"
    },
    {
      icon: Award,
      title: "Trusted & Reliable",
      description: "Thousands of satisfied customers and 5-star rated service providers"
    }
  ];

  const howItWorksSteps = [
    {
      step: "1",
      title: "Choose a Service",
      description: "Browse our services or describe your problem. We'll match you with the right professional.",
      icon: Search,
      color: "from-purple-500 to-violet-500"
    },
    {
      step: "2", 
      title: "Book an Appointment",
      description: "Select your preferred date and time. Get instant confirmation and professional details.",
      icon: Calendar,
      color: "from-violet-500 to-purple-500"
    },
    {
      step: "3",
      title: "Get Your Work Done",
      description: "Our verified professional arrives on time, completes the work, and you pay securely online.",
      icon: CheckCircle,
      color: "from-purple-600 to-violet-600"
    }
  ];

  const testimonials = [
    {
      name: 'Emily Wilson',
      review: 'Amazing service! The electrician arrived exactly on time and fixed our ceiling fan issue quickly. The booking process was so easy and the pricing was very fair.',
      rating: 5,
      service: 'Electrical Repair',
    //   avatar: 'EW'
    },
    {
      name: 'Robert Chen',
      review: 'Outstanding plumber! He explained everything clearly, worked efficiently, and cleaned up after himself. HomeEase made finding a reliable professional so simple.',
      rating: 5,
      service: 'Plumbing Service',
    //   avatar: 'RC'
    },
    {
      name: 'Maria Garcia',
      review: 'The deep cleaning service exceeded all expectations. My home looks brand new! Professional, thorough, and great value for money.',
      rating: 5,
      service: 'Deep Cleaning',
    //   avatar: 'MG'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  

  
  return (
    <div>
      {/* Hero Slider Section */}
      <section className="relative h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ImageWithFallback
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-violet-900/60 to-transparent" />
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <motion.div 
                className="max-w-2xl text-white"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-purple-100">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={()=>navigate("/booking")}
                    className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-8 py-4 rounded-2xl text-lg shadow-2xl transition-all hover:scale-105"
                  >
                    Book a Service
                    <ArrowRight className="w-5 h-5 ml-2 inline" />
                  </button>
                  <button 
                    onClick={()=>navigate("/services")}
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105"
                  >
                    View Services
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all hover:scale-110"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all hover:scale-110"
        >
          <ArrowRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all hover:scale-125 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  About HomeEase
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  HomeEase is your trusted partner for all home service needs. We connect homeowners with verified, professional service providers who deliver exceptional quality work at fair prices.
                </p>
                <p className="text-gray-600 mb-6">
                  Founded with the mission to make home maintenance stress-free, we've helped thousands of families find reliable professionals for everything from emergency plumbing to routine cleaning services.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">10,000+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
                  <div className="text-gray-600">Verified Professionals</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">4.9★</div>
                  <div className="text-gray-600">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
                  <div className="text-gray-600">Customer Support</div>
                </div>
              </div>

              <button 
                onClick={()=>navigate("/services")}
                className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-8 py-3 rounded-xl transition-all hover:scale-105"
              >
                Learn More About Our Services
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBob21lJTIwc2VydmljZSUyMHRlYW0lMjB3b3JrZXJzfGVufDF8fHx8MTc1ODA0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional home service team"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-500 to-violet-500 text-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8" />
                  <div>
                    <div className="font-bold text-lg">Trusted Team</div>
                    <div className="text-purple-100">Professional Service</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose HomeEase?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to connecting you with the best home service professionals in your area
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <Card className="border-0 shadow-lg rounded-2xl py-5 hover:shadow-xl transition-all hover:scale-105 h-full">
                    <CardContent className="p-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-600 w-full">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get your home service needs met in three simple steps
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-center relative"
                >
                  {/* Connecting Line */}
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-purple-300 to-violet-300 transform translate-x-8 z-0" />
                  )}
                  
                  <div className="relative z-10">
                    <div className={`w-20 h-20 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    
                    <div className="mb-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-600 rounded-full font-bold text-lg mb-4">
                        {step.step}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 max-w-sm mx-auto">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center  mt-16">
            <button 
              onClick={()=>navigate("/services")}
              className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-8 py-4 rounded-2xl text-lg shadow-lg transition-all hover:scale-105"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 inline ml-3 " />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-violet-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional home services at your fingertips. Book trusted experts for any job.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {services.map((service, index) => {
              const Icon = LucideIcons[service.icon] || LucideIcons.HelpCircle;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer"
                  onClick={()=>navigate("/services")}
                >
                  <Card className="hover:shadow-lg transition-all border-0 shadow-md rounded-2xl bg-white h-full">
                    <CardContent className="flex flex-col items-center p-6">
                      <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-4`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="font-semibold text-gray-900 text-center mb-2">{service.name}</h3>
                      <p className="text-sm text-gray-600 text-center mb-4">{service.description}</p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate("/booking")
                        }}
                        className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white rounded-xl transition-all hover:scale-105"
                      >
                        Book Now
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600">Real experiences from satisfied customers</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="border-0 shadow-lg bg-white rounded-2xl h-full hover:shadow-xl transition-all hover:scale-105">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">"{testimonial.review}"</p>
                    <div className="flex items-center space-x-3">
                      {/* <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gradient-to-r from-purple-500 to-violet-500 text-white">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar> */}
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.service}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-purple-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-purple-100">
              Join thousands of satisfied customers who trust HomeEase for their home service needs. Book now or register as a service provider.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button 
                onClick={()=>navigate("/booking")}
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-2xl text-lg shadow-2xl transition-all hover:scale-105"
              >
                Book Your Service Now
                <CheckCircle className="w-5 h-5 ml-2 inline" />
              </button>
              <button 
                onClick={()=>navigate("/services")}
                variant="outline"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-2xl text-lg shadow-2xl transition-all hover:scale-105"

              >
                Explore Services
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-purple-100">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>24/7 Support: 1-800-HOMEEASE</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Available in 50+ Cities</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}


export default HomePage;