import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions? Need help with your booking? We're here to assist you
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 shadow-card-custom animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?"
                  className="min-h-[120px]"
                />
              </div>
              
              <Button variant="default" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Card className="p-6 shadow-card-custom">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  <p className="text-sm text-muted-foreground">Available 24/7 for bookings</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-card-custom">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground">booking@footballcourts.com</p>
                  <p className="text-sm text-muted-foreground">We reply within 2 hours</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-card-custom">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Location</h4>
                  <p className="text-muted-foreground">123 Sports Avenue<br />Downtown District, City 12345</p>
                  <p className="text-sm text-muted-foreground">Main office and flagship courts</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-card-custom">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Operating Hours</h4>
                  <p className="text-muted-foreground">Courts: 6:00 AM - 11:00 PM</p>
                  <p className="text-muted-foreground">Office: 9:00 AM - 6:00 PM</p>
                  <p className="text-sm text-muted-foreground">7 days a week</p>
                </div>
              </div>
            </Card>
            
            {/* Emergency Contact */}
            <Card className="p-6 bg-accent/5 border-accent/20 shadow-card-custom">
              <h4 className="font-semibold text-foreground mb-2 flex items-center">
                <Phone className="h-4 w-4 mr-2 text-accent" />
                Emergency Support
              </h4>
              <p className="text-muted-foreground mb-2">
                For urgent issues during your court time:
              </p>
              <p className="font-medium text-accent">+1 (555) 911-HELP</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;