import { Card } from "@/components/ui/card";
import { Shield, Clock, CreditCard, MapPin, Users, Star } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "24/7 Booking",
    description: "Book your court anytime, anywhere with our seamless online platform",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "Your transactions are protected with bank-level security encryption",
    color: "text-accent"
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    description: "Courts located in convenient areas with easy access and parking",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "Group Bookings",
    description: "Perfect for teams, corporate events, and tournaments",
    color: "text-accent"
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Pay now or reserve and pay later - whatever works for you",
    color: "text-primary"
  },
  {
    icon: Star,
    title: "Premium Quality",
    description: "Professional-grade courts with top-tier maintenance and equipment",
    color: "text-accent"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-4 bg-grass-gradient">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Experience the best in football court booking with our premium features and services
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="p-8 bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-105 hover:shadow-orange animate-fade-in border-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-center">
                <div className={`inline-flex p-4 rounded-full bg-muted/50 mb-6 ${feature.color}`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto animate-scale-in">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Play?
            </h3>
            <p className="text-white/90 mb-6">
              Join thousands of players who trust us for their football court bookings
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">1000+</div>
                <div className="text-white/80 text-sm">Bookings This Month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">4.9⭐</div>
                <div className="text-white/80 text-sm">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">50+</div>
                <div className="text-white/80 text-sm">Premium Courts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;