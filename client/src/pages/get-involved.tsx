import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Megaphone, Lightbulb, HeartHandshake, Share2, Handshake } from "lucide-react";

const GetInvolved = () => {
  const handleVolunteerApplication = () => {
    // External form redirect - replace with actual URL when available
    window.open("https://forms.google.com/volunteer-application", "_blank");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 gradient-border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">Get Involved</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us in creating lasting change. There are many ways to support our mission and make a difference.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Volunteer</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Join our team of dedicated volunteers and contribute your skills to meaningful projects in education and healthcare.
                </p>
                <Button onClick={handleVolunteerApplication} className="w-full">
                  <HeartHandshake className="w-5 h-5 mr-2" />
                  Apply to Volunteer
                </Button>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Megaphone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Spread Awareness</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Help us reach more people by sharing our mission and impact stories with your network and community.
                </p>
                <Button variant="outline" className="w-full">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share Our Story
                </Button>
              </CardContent>
            </Card>
            
            <Card className="p-8 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Partner With Us</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Explore partnership opportunities for organizations, schools, and businesses looking to make an impact.
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact">
                    <Handshake className="w-5 h-5 mr-2" />
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Help Section */}
      <section className="py-20 gradient-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">How You Can Help</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every contribution, big or small, makes a meaningful difference in the lives of those we serve.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Volunteers working together" 
                className="rounded-xl shadow-lg w-full h-auto" 
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Volunteer Your Time</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you have professional skills to share or simply want to help with community projects, your time is invaluable.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Share Your Expertise</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We welcome professionals from all fields to contribute their knowledge and mentor community members.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">Advocate for Change</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Help us amplify our message by sharing our work with your network and advocating for educational equity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
