import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Clock, Star } from "lucide-react";
import court1 from "@/assets/court-1.jpg";
import court2 from "@/assets/court-2.jpg";
import court3 from "@/assets/court-3.jpg";

const courts = [
  {
    id: 1,
    name: "Elite Field A",
    image: court1,
    location: "Downtown Sports Complex",
    price: 45,
    capacity: "7v7",
    rating: 4.9,
    amenities: ["LED Lighting", "Artificial Grass", "Changing Rooms"],
    available: true
  },
  {
    id: 2,
    name: "Pro Court B",
    image: court2,
    location: "North Side Arena",
    price: 55,
    capacity: "11v11",
    rating: 4.8,
    amenities: ["Floodlights", "Premium Turf", "Parking"],
    available: true
  },
  {
    id: 3,
    name: "Indoor Arena C",
    image: court3,
    location: "Central Sports Hub",
    price: 65,
    capacity: "5v5",
    rating: 5.0,
    amenities: ["Climate Control", "Wooden Floor", "Sound System"],
    available: false
  }
];

const CourtsSection = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Premium Courts Available
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our selection of professional football courts equipped with top-tier facilities
          </p>
        </div>
        
        {/* Courts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courts.map((court, index) => (
            <Card 
              key={court.id} 
              className="overflow-hidden hover:shadow-field transition-all duration-300 hover:scale-105 animate-fade-in border-0 shadow-card-custom"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Court Image */}
              <div className="relative">
                <img 
                  src={court.image} 
                  alt={court.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  {court.available ? (
                    <Badge className="bg-primary text-primary-foreground">Available</Badge>
                  ) : (
                    <Badge variant="destructive">Booked</Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/50 rounded-lg px-2 py-1">
                  <Star className="h-3 w-3 text-accent fill-accent" />
                  <span className="text-white text-sm font-medium">{court.rating}</span>
                </div>
              </div>
              
              {/* Court Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{court.name}</h3>
                
                <div className="flex items-center text-muted-foreground mb-3">
                  <MapPin className="h-4 w-4 mr-2 text-primary" />
                  <span className="text-sm">{court.location}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm font-medium">{court.capacity}</span>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    ${court.price}<span className="text-sm text-muted-foreground">/hour</span>
                  </div>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {court.amenities.map((amenity) => (
                      <Badge 
                        key={amenity} 
                        variant="secondary" 
                        className="text-xs bg-primary/10 text-primary border-primary/20"
                      >
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Action Button */}
                <Button 
                  variant={court.available ? "default" : "secondary"} 
                  className="w-full"
                  disabled={!court.available}
                >
                  <Clock className="mr-2 h-4 w-4" />
                  {court.available ? "Book Now" : "Fully Booked"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
            View All Courts
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CourtsSection;