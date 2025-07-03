
import React from "react";
import { Building, Map, CreditCard, Users } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <Building className="h-10 w-10 text-white" />,
      title: "List Your Property",
      description: "Homeowners pay ₦2,000 to list their property with photos and details.",
      color: "bg-propitious-primary"
    },
    {
      icon: <Map className="h-10 w-10 text-white" />,
      title: "Browse Properties",
      description: "Browse all available properties with full location details at no cost.",
      color: "bg-propitious-secondary"
    },
    {
      icon: <Users className="h-10 w-10 text-white" />,
      title: "Connect Directly",
      description: "Connect with the property owner to arrange viewings and discuss terms.",
      color: "bg-cyan-600"
    },
    {
      icon: <CreditCard className="h-10 w-10 text-white" />,
      title: "Secure Transaction",
      description: "We charge a 2% connection fee on successful transactions between owners and tenants.",
      color: "bg-purple-600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">How Propitious Works</h2>
          <p className="text-gray-600">
            Our platform makes it easy for homeowners to list their properties and for tenants to find their dream homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-sm p-6 border-t-4 hover:shadow-md transition-shadow"
              style={{ borderTopColor: step.color.replace('bg-', '') === 'bg-propitious-primary' ? '#E21B70' : 
                                       step.color.replace('bg-', '') === 'bg-propitious-secondary' ? '#F98300' : 
                                       step.color.replace('bg-', '') === 'bg-cyan-600' ? '#0891b2' : '#9333ea' }}
            >
              <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto`}>
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">{step.title}</h3>
              <p className="text-gray-600 text-center">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-6 rounded-lg shadow-sm max-w-3xl mx-auto border border-gray-100">
          <h3 className="text-xl font-semibold mb-4 text-center">Why Choose Propitious?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="font-bold text-propitious-primary text-2xl mb-1">100%</div>
              <p className="text-gray-600">Verified Listings</p>
            </div>
            <div className="text-center">
              <div className="font-bold text-propitious-primary text-2xl mb-1">₦2,000</div>
              <p className="text-gray-600">Fixed Fee Structure</p>
            </div>
            <div className="text-center">
              <div className="font-bold text-propitious-primary text-2xl mb-1">24/7</div>
              <p className="text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
