import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Users, CreditCard } from "lucide-react";

const BookingSection = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedCourt, setSelectedCourt] = useState("");
  const [duration, setDuration] = useState("");

  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", 
    "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
  ];

  const courts = ["Elite Field A", "Pro Court B", "Indoor Arena C"];

  const handleBooking = () => {
    // Booking logic would go here
    alert("Booking request submitted!");
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Quick Booking
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select your preferred court, time, and book instantly
          </p>
        </div>
        
        {/* Booking Form */}
        <Card className="p-8 shadow-card-custom animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Court Selection */}
            <div className="space-y-2">
              <Label htmlFor="court" className="text-sm font-medium flex items-center">
                <Users className="h-4 w-4 mr-2 text-primary" />
                Select Court
              </Label>
              <Select value={selectedCourt} onValueChange={setSelectedCourt}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a court" />
                </SelectTrigger>
                <SelectContent>
                  {courts.map((court) => (
                    <SelectItem key={court} value={court}>
                      {court}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Date Selection */}
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-primary" />
                Date
              </Label>
              <Input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            {/* Time Selection */}
            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-medium flex items-center">
                <Clock className="h-4 w-4 mr-2 text-primary" />
                Start Time
              </Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Duration Selection */}
            <div className="space-y-2">
              <Label htmlFor="duration" className="text-sm font-medium flex items-center">
                <Clock className="h-4 w-4 mr-2 text-primary" />
                Duration
              </Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Hour</SelectItem>
                  <SelectItem value="1.5">1.5 Hours</SelectItem>
                  <SelectItem value="2">2 Hours</SelectItem>
                  <SelectItem value="3">3 Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Pricing Summary */}
          {selectedCourt && duration && (
            <div className="bg-muted/50 rounded-lg p-6 mb-6 animate-scale-in">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium">Booking Summary</span>
                <span className="text-2xl font-bold text-primary">
                  ${(selectedCourt === "Elite Field A" ? 45 : selectedCourt === "Pro Court B" ? 55 : 65) * parseFloat(duration)}
                </span>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Court: {selectedCourt}</span>
                  <span>{duration} hour{parseFloat(duration) > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date: {selectedDate || "Not selected"}</span>
                  <span>Time: {selectedTime || "Not selected"}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Booking Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="default" 
              size="lg" 
              className="flex-1 text-lg py-6"
              onClick={handleBooking}
              disabled={!selectedCourt || !selectedDate || !selectedTime || !duration}
            >
              <CreditCard className="mr-2 h-5 w-5" />
              Book & Pay Now
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="flex-1 text-lg py-6"
              disabled={!selectedCourt || !selectedDate || !selectedTime || !duration}
            >
              Reserve (Pay Later)
            </Button>
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-4">
            Free cancellation up to 2 hours before your booking
          </p>
        </Card>
      </div>
    </section>
  );
};

export default BookingSection;