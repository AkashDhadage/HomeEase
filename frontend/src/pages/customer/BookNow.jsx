import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css"; // default styles
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react"; // Import all icons once
import { ArrowLeft, ArrowRight, CheckCircle, Clock, Star, CreditCard, Smartphone, Calendar as CalendarIcon, User, Home,Settings } from 'lucide-react';
import API from '../../api/axios';
import { toast } from 'react-toastify'; // Import toast
import { useNavigate } from 'react-router-dom';

export default function BookNowPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [loading, setLoading] = useState(false); // Loading state
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    serviceDescription: ''
  });

  const [services , setServices] = useState([]);
  const [providers , setProviders] = useState([]);
  const [unavailableSlots, setUnavailableSlots] = useState([]); // <-- new state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await API.get('/customer/services'); // Fetch services from the API
        setServices(response.data);
        const providersResponse = await API.get('/customer/providers');
        setProviders(providersResponse.data);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
  }, []);

  // new effect: fetch provider bookings for selected date and set unavailable slots
  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (!selectedProvider || !selectedDate) {
        setUnavailableSlots([]);
        return;
      }
      try {
  const dateStr = selectedDate.toISOString().split("T")[0];

  const res = await API.get(
    `/customer/providers/${selectedProvider}/bookings?date=${dateStr}`
  );

  // Direct array of strings
  const times = Array.isArray(res.data) ? res.data : [];

  setUnavailableSlots(times);

} catch (err) {
  console.error("Error fetching booked slots:", err);
  setUnavailableSlots([]);
}

    };

    fetchBookedSlots();
  }, [selectedProvider, selectedDate]);

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  const steps = [
    { number: 1, title: 'Select Service', icon: Settings },
    { number: 2, title: 'Choose Provider', icon: User },
    { number: 3, title: 'Schedule', icon: CalendarIcon },
    { number: 4, title: 'Details', icon: Home },
    { number: 5, title: 'Payment', icon: CreditCard }
  ];

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const selectedServiceData = services.find(s => s._id === selectedService);
  const selectedProviderData = providers.find(p => p._id === selectedProvider);

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-12">
      <div className="flex items-center space-x-4">
        {steps.map((step, index) => {
          const Icon =  LucideIcons[step.icon] || LucideIcons.HelpCircle;
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;
          
          return (
            <div key={step.number} className="flex items-center">
              <div className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-all ${
                isCompleted 
                  ? 'bg-green-500 text-white' 
                  : isActive 
                    ? 'bg-gradient-to-r from-purple-500 to-violet-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
              }`}>
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <Icon className="w-6 h-6" />
                )}
              </div>
              <div className="ml-3 hidden md:block">
                <p className={`text-sm font-medium ${
                  isActive ? 'text-purple-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                }`}>
                  Step {step.number}
                </p>
                <p className={`text-xs ${
                  isActive ? 'text-purple-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-4 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardHeader className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">Select Your Service</h1>
          <p className="text-gray-600 text-lg font-semibold">Choose the type of service you need</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = LucideIcons[service.icon] || LucideIcons.HelpCircle;service.icon;
              const isSelected = selectedService === service._id;
              
              return (
                <motion.div
                  key={service._id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                      isSelected 
                        ? 'ring-2 ring-purple-500 shadow-lg bg-purple-50' 
                        : 'hover:shadow-lg border hover:border-purple-200'
                    }`}
                    onClick={() => setSelectedService(service._id)}
                  >
                    <CardContent className="py-6 text-center">
                      <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mx-auto mb-4`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <h1 className="font-semibold text-lg text-gray-900 mb-2">{service.name}</h1>
                      <p className="text-lg text-gray-600 mb-3">{service.description}</p>
                      <span  className="rounded-xl bg-gray-300 px-3 py-1">&#8377;{service.price}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900">Choose Your Provider</CardTitle>
          <p className="text-gray-600">Select from our top-rated professionals</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {providers
              .filter(provider => {
                // Check if a service is selected and if the provider's service matches the selected service
                return selectedServiceData 
                  ? provider.service.toLowerCase() === selectedServiceData.name.toLowerCase() 
                  : true; // If no service is selected, show all providers
              })
              .map(provider => {
                const isSelected = selectedProvider === provider._id;

                return (
                  <motion.div
                    key={provider._id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                        isSelected 
                          ? 'ring-2 ring-purple-500 shadow-lg bg-purple-50' 
                          : 'hover:shadow-lg border hover:border-purple-200'
                      }`}
                      onClick={() => setSelectedProvider(provider._id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <ImageWithFallback
                            src={provider.image}
                            alt={provider.name}
                            className="w-16 h-16 rounded-2xl object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{provider.name}</h3>
                            <span className="rounded-xl bg-gray-300">{provider.service}</span>
                            <div className="flex items-center space-x-1 mt-2">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{provider.rating}</span>
                              <span className="text-gray-500">({provider.reviews} reviews)</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">&#8377;{provider.price}/hr</p>
                            <p className="text-sm text-gray-500">{provider.location}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900">Schedule Your Service</CardTitle>
          <p className="text-gray-600">Select your preferred date and time</p>
        </CardHeader>
        <CardContent >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4 flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2 text-purple-500" />
                Select Date
              </h3>
              <div className=" bg-white  rounded-2xl shadow-lg">
      <DayPicker

        mode="single"
        disabled={{ before: new Date() }}
        selected={selectedDate}
        onSelect={setSelectedDate}
        className="rounded-2xl p-10 shadow-sm"
      />
      {selectedDate && (
        <p className="mt-4 pb-4 text-center text-gray-700">
          You picked:{" "}
          <span className="font-semibold">
            {selectedDate.toLocaleDateString()}
          </span>
        </p>
      )}
    </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-violet-500" />
                Select Time
              </h3>

              {/* only render timeSlots that are NOT in unavailableSlots */}
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.filter(t => !unavailableSlots.includes(t)).map((time) => (
                  <button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-2xl p-2 border border-gray-300 ${selectedTime === time ? 
                      "bg-gradient-to-r from-purple-500 to-violet-500 text-white" : 
                      "hover:bg-purple-50 hover:border-purple-300"
                    }`}
                  >
                    {time}
                  </button>
                ))}

                {/* show message if all slots unavailable */}
                {timeSlots.filter(t => !unavailableSlots.includes(t)).length === 0 && (
                  <div className="col-span-2 p-4 text-center text-sm text-red-600">
                    No available time slots for selected date. Please choose another date.
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900">Your Details</CardTitle>
          <p className="text-gray-600">Please provide your contact and service information</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName">First Name</label><br />
              <input
                id="firstName"
                autoFocus
                value={customerInfo.firstName}
                onChange={(e) => setCustomerInfo({...customerInfo, firstName: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label htmlFor="lastName">Last Name</label><br />
              <input
                id="lastName"
                value={customerInfo.lastName}
                onChange={(e) => setCustomerInfo({...customerInfo, lastName: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="Enter your last name"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email">Email</label><br />
              <input
                id="email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="phone">Phone Number</label><br />
              <input
                id="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="+91 12345-67890"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="address">Service Address</label><br />
            <input
              id="address"
              value={customerInfo.address}
              onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                className="rounded-2xl bg-gray-100 w-3/4 p-2 pl-5"
              placeholder="123 Main Street"
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="city">City</label><br />
              <input
                id="city"
                value={customerInfo.city}
                onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="Enter city"
              />
            </div>
            <div>
              <label htmlFor="zipCode">ZIP Code</label><br />
              <input
                id="zipCode"
                value={customerInfo.zipCode}
                onChange={(e) => setCustomerInfo({...customerInfo, zipCode: e.target.value})}
                className="rounded-2xl bg-gray-100 w-full p-2 pl-5"
                placeholder="12345"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="serviceDescription">Service Description</label><br />
            <textarea
              id="serviceDescription"
              value={customerInfo.serviceDescription}
              onChange={(e) => setCustomerInfo({...customerInfo, serviceDescription: e.target.value})}
                className="rounded-2xl bg-gray-100 w-3/4 p-2 pl-5"
              placeholder="Please describe the issue or service needed..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderStep5 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Booking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedServiceData && (
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-2xl ${selectedServiceData.color} flex items-center justify-center`}>
                  <LucideIcons.WrenchIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold">{selectedServiceData.name}</p>
                  <p className="text-sm text-gray-600">{selectedServiceData.price}</p>
                </div>
              </div>
            )}
            
            {selectedProviderData && (
              <div className="flex items-center space-x-3">
                <ImageWithFallback
                  src={selectedProviderData.image}
                  alt={selectedProviderData.name}
                  className="w-12 h-12 rounded-2xl object-cover"
                />
                <div>
                  <p className="font-semibold">{selectedProviderData.name}</p>
                  <div className="flex items-center">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm">{selectedProviderData.rating}</span>
                  </div>
                </div>
              </div>
            )}
            
            <hr />
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{selectedDate?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span>{customerInfo.address}</span>
              </div>
            </div>
            
            <hr />
            
            <div className="flex justify-between font-semibold">
              <span>Estimated Total:</span>
              <span> &#8377;{selectedProviderData.price}(2 hrs minimum)</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
     <div className="space-y-4">
      <div className="flex items-center space-x-3 p-4 border rounded-2xl hover:bg-gray-50">
        <input
          type="radio"
          id="card"
          name="payment"
          value="card"
          checked={paymentMethod === "card"}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className=""
        />
        <CreditCard className="w-5 h-5 text-gray-600" />
        <label htmlFor="card" className="flex-1 cursor-pointer">
          Credit/Debit Card
        </label>
      </div>

      <div className="flex items-center space-x-3 p-4 border rounded-2xl hover:bg-gray-50">
        <input
          type="radio"
          id="upi"
          name="payment"
          value="upi"
          checked={paymentMethod === "upi"}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className=""
        />
        <Smartphone className="w-5 h-5 text-gray-600" />
        <label htmlFor="upi" className="flex-1 cursor-pointer">
          UPI Payment
        </label>
      </div>

      <div className="flex items-center space-x-3 p-4 border rounded-2xl hover:bg-gray-50">
        <input
          type="radio"
          id="cashOnDelivary"
          name="payment"
          value="cashOnDelivary"
          checked={paymentMethod === "cashOnDelivary"}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className=""
        />
                <LucideIcons.Wallet className="w-5 h-5 text-gray-600" />

        <label htmlFor="cashOnDelivary" className="flex-1 cursor-pointer">
          Cash On Service
        </label>
      </div>
    </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-2">
                <input type='checkbox' id="terms" />
                <label htmlFor="terms" className="text-sm">I agree to the Terms of Service and Privacy Policy</label>
              </div>
              
              <div className="flex items-center space-x-2">
                <input type='checkbox' id="notifications" />
                <label htmlFor="notifications" className="text-sm">Send me booking confirmations and updates</label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );

  const handleBooking = async () => {
    setLoading(true); // Set loading to true
    const bookingData = {
      provider: selectedProvider,
      // customer:  // Replace with actual customer ID from your auth context or state
      service: selectedServiceData._id,
      date: selectedDate,
      time: selectedTime,
      price: selectedProviderData.price,
      notes: customerInfo.serviceDescription,
      address: customerInfo.address,
      city: customerInfo.city,
      phone:customerInfo.phone,
      zip: customerInfo.zipCode,
    };
    try {
      const response = await API.post('/customer/bookings', bookingData); // Adjust the endpoint as necessary
      toast.success("Order confirmed!"); // Show success toast
      // Navigate to home page after confirmation
      navigate('/home'); // Redirect to home page
    } catch (error) {
      console.error("Error creating booking:", error);
      toast.error("Error creating booking. Please try again."); // Show error toast
    } finally {
      setLoading(false); // Set loading to false after the process
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-violet-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Book Your Service</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete your booking in just a few simple steps. Professional service, guaranteed satisfaction.
            </p>
          </div>
          
          {renderStepIndicator()}
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
          
          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12">
            <button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="rounded-2xl px-6 hover:bg-purple-500 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2 inline" />
              Previous
            </button>
            
            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !selectedService) ||
                  (currentStep === 2 && !selectedProvider) ||
                  (currentStep === 3 && (!selectedDate || !selectedTime)) ||
                  (currentStep === 4 && (!customerInfo.firstName || !customerInfo.email || !customerInfo.phone || !customerInfo.address))
                }
                className="bg-gradient-to-r px-6 py-2 from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white rounded-2xl"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </button>
            ) : (
              <button
                onClick={handleBooking} // Call handleBooking on click
                disabled={!paymentMethod || loading} // Disable if loading
                className={`bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white rounded-2xl px-8 py-3 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Booking...' : 'Confirm Booking'} {/* Show loading text */}
                <CheckCircle className="w-5 h-5 ml-2 inline" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}