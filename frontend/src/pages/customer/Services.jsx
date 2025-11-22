import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/Card";
import { motion } from "framer-motion";

import {Wrench,Zap,Hammer,Sparkles,Settings,PaintBucket,Filter,Star,Search,AlertTriangle,Phone,Clock} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";
import * as LucideIcons from "lucide-react"; // Import all icons once
import API from "../../api/axios";
function Services() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rating");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [services , setServices] = useState([]);

  const featuredProviders = [
    {
      name: "John Smith",
      service: "Electrician",
      rating: 4.9,
      reviews: 127,
      price: "85/hr",
      location: "2.3 miles away",
      image:
        "https://images.unsplash.com/photo-1467733238130-bb6846885316?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBlbGVjdHJpY2lhbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzU1ODU2MjM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "electrical",
    },
    {
      name: "Mike Johnson",
      service: "Plumber",
      rating: 4.8,
      reviews: 89,
      price: "75/hr",
      location: "1.8 miles away",
      image:
        "https://images.unsplash.com/photo-1599463698367-11cb72775b67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwcmVwYWlyJTIwc2VydmljZXxlbnwxfHx8fDE3NTU4NTYyMzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "plumbing",
    },
    {
      name: "Sarah Davis",
      service: "Carpenter",
      rating: 4.9,
      reviews: 156,
      price: "90/hr",
      location: "3.1 miles away",
      image:
        "https://images.unsplash.com/photo-1629085281900-455f2f1fc5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYXJwZW50ZXIlMjB3b29kd29ya2luZ3xlbnwxfHx8fDE3NTU4ODQ4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "carpentry",
    },
    {
      name: "Lisa Brown",
      service: "Cleaning",
      rating: 5.0,
      reviews: 203,
      price: "60/hr",
      location: "1.2 miles away",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNsZWFuaW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NTU4NTYyMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "cleaning",
    },
    {
      name: "David Wilson",
      service: "Appliance Repair",
      rating: 4.6,
      reviews: 94,
      price: "95/hr",
      location: "2.8 miles away",
      image:
        "https://images.unsplash.com/photo-1753964724380-2c5ae02512a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsaWFuY2UlMjByZXBhaXIlMjB0ZWNobmljaWFufGVufDF8fHx8MTc1NTc4Nzk2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "appliance",
    },
  ];
  const testimonials = [
    {
      name: 'Emily Wilson',
      review: 'Amazing service! The electrician arrived on time and fixed our issue quickly.',
      rating: 5,
      service: 'Electrical Repair',
      avatar: 'EW'
    },
    {
      name: 'Robert Chen',
      review: 'Professional plumber, fair pricing, and excellent work quality.',
      rating: 5,
      service: 'Plumbing Service',
      avatar: 'RC'
    },
    {
      name: 'Maria Garcia',
      review: 'The cleaning service was outstanding. They transformed our home!',
      rating: 5,
      service: 'Deep Cleaning',
      avatar: 'MG'
    }
  ];


   useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await API.get('/customer/services'); // Fetch services from the API
        setServices(response.data); // Set the services data to state
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices(); // Call the fetch function
  }, []);

  // ✅ Apply search + filter + sort for services
  const filteredServices = services
    .filter((service) => {
      const matchesSearch = service.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      if (selectedFilter === "all") return matchesSearch;
      return service.name === selectedFilter && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.avgRating - a.avgRating;
      if (sortBy === "price") return a.price - b.price;
      return 0;
    });

  // ✅ Apply filter + sort for featured providers
  const filteredProviders = featuredProviders
    .filter((provider) => {
      const matchesSearch = provider.service
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      if (selectedFilter === "all") return matchesSearch;
      return provider.category === selectedFilter && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price") {
        const priceA = parseInt(a.price.replace(/\D/g, ""), 10);
        const priceB = parseInt(b.price.replace(/\D/g, ""), 10);
        return priceA - priceB;
      }
      return 0;
    });

  return (
    <div>
      {/* ---- keep your existing sections ---- */}
      {/* Replace only the places where you use services/providers */}
      {/* Use filteredServices and filteredProviders instead of original arrays */}
    <section className="bg-gradient-to-br from-purple-100 to-violet-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Professional Home Services
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Find trusted professionals for all your home maintenance needs. Quality service, transparent pricing, and guaranteed satisfaction.
          </motion.p>
          
          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
           <div className="relative bg-white shadow-lg rounded-2xl flex items-center w-full max-w-2xl mx-auto">
  {/* Search Icon */}
  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

  {/* Input */}
  <input
    placeholder="Search for plumbing, electrical, cleaning..."
    className="pl-12 pr-4 py-3 text-base w-full rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500"
  />

  {/* Button */}
  <button
    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl text-white font-medium
               bg-gradient-to-r from-purple-500 to-violet-500 
               hover:from-purple-600 hover:to-violet-600 
               px-6 py-2 shadow-md transition"
  >
    Search
  </button>
</div>

          </motion.div>
        </div>
      </section>
      <section className="py-8 bg-white ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Search */}
           

            {/* Filter */}
            <div className="flex items-center space-x-3">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-900">Filter:</span>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border-none rounded-lg px-3 py-2 shadow-sm"
              >
                <option value="all">All Services</option>
                <option value="plumbing">Plumbing</option>
                <option value="electrical">Electrical</option>
                <option value="cleaning">Cleaning</option>
                <option value="carpentry">Carpentry</option>
                <option value="painting">Painting</option>
                <option value="appliance">Appliance</option>
              </select>
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-3">
              <span className="font-medium text-gray-900">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-none rounded-lg px-3 py-2 shadow-sm"
             
              >
                <option value="rating">Rating</option>
                <option value="price">Price</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our wide range of professional home services
            </p>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, index) => {
                const Icon = LucideIcons[service.icon] || LucideIcons.HelpCircle;
                return (
                  <Card
                    key={index}
                    className="hover:shadow-2xl transition-all duration-300 border-0 shadow-lg rounded-2xl h-full"
                  >
                    <CardContent className="p-8">
                      <div
                        className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-gray-900">
                            {service.avgRating}
                          </span>
                        </div>
                        <span className="text-lg font-bold text-gray-900">
                          Starting &#8377;{service.price}
                        </span>
                      </div>
                      <button
                      onClick={()=>navigate("/booking")}
                      className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white rounded-2xl py-3 shadow-md">
                        Book Now
                      </button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg">
              No services found matching your criteria.
            </p>
          )}
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Professionals
            </h2>
            <p className="text-lg text-gray-600">
              Top-rated service providers near you
            </p>
          </div>

          <div className="flex overflow-x-auto space-x-6 pb-4">
            {filteredProviders.map((provider, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-shrink-0"
              >
                <Card className="w-80 hover:shadow-2xl transition-all duration-300 border-0 shadow-lg rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <ImageWithFallback
                        src={provider.image}
                        alt={provider.name}
                        className="w-16 h-16 rounded-2xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">
                          {provider.name}
                        </h3>
                        <span className="rounded-2xl px-3 bg-gray-300">
                          {provider.service}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{provider.rating}</span>
                        <span className="text-gray-500">
                          ({provider.reviews})
                        </span>
                      </div>
                      <span className="font-bold text-gray-900">
                       &#8377; {provider.price}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">
                      {provider.location}
                    </p>

                    <button
                    onClick={()=>navigate("/booking")}
                    className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white rounded-2xl">
                      Book Now
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Testimonials Preview */}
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
                <Card className="border-0 shadow-lg bg-white rounded-2xl h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.review}"</p>
                    <div className="flex items-center space-x-3">
                      {/* <Avatar className="w-10 h-10">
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

      {/* Call-to-Action Section */}
      <section className="py-20 bg-gradient-to-r from-red-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Need Urgent Help?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Emergency home services available 24/7. Get immediate assistance from our verified professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
  {/* Emergency Button */}
  <button className="flex items-center justify-center px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-lg font-medium shadow-lg transition">
    <Phone className="w-5 h-5 mr-2" />
    Call Emergency Line
  </button>

  {/* Instant Booking Button */}
  <button
    onClick={()=>navigate("/booking")}
    className="flex items-center justify-center px-8 py-3 bg-gradient-to-r from-purple-500 to-violet-500 
               hover:from-purple-600 hover:to-violet-600 text-white rounded-2xl text-lg font-medium 
               shadow-lg transition"
  >
    <Clock className="w-5 h-5 mr-2" />
    Book Instantly
  </button>
</div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;
