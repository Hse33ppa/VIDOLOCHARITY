import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedCounter from "@/components/animated-counter";
import { Users, ArrowRight, GraduationCap, School } from "lucide-react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/hero-background.jpeg')`,
            filter: 'blur(5px)',
            transform: 'scale(1.05)',
          }}
        ></div>
        <div className="relative z-10 text-white p-8 rounded-lg max-w-4xl mx-auto bg-black bg-opacity-50">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Empowering Communities, Enriching Lives
          </h1>
          <p className="text-lg md:text-xl text-white mb-8 leading-relaxed animate-fade-in">
            Vidolo is dedicated to creating lasting change through education, healthcare, and sustainable development initiatives across underserved communities worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" className="bg-primary">
              <Link href="/get-involved" className="flex items-center justify-center">
                <Users className="w-5 h-5 mr-2" />
                Get Involved
              </Link>
            </Button>
            <Button size="lg">
              <Link href="/about" className="flex items-center justify-center">
                <ArrowRight className="w-5 h-5 mr-2" />
                Learn More
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 gradient-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Impact</h2>
            <p className="text-lg text-muted-foreground">Making a difference in communities worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Card className="text-center p-8 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter target={2500} />
                </div>
                <p className="text-lg font-medium text-muted-foreground">Children Educated So Far</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <School className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter target={45} />
                </div>
                <p className="text-lg font-medium text-muted-foreground">Participating Schools</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Preview */}
      <section className="py-20 gradient-border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Children learning in classroom" 
                  className="rounded-xl shadow-lg w-full h-auto" 
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    To empower communities through education, healthcare, and sustainable development initiatives that create lasting positive change and opportunity.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
