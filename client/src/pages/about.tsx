import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 gradient-border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">About Vidolo</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with a vision to create sustainable change, Vidolo works tirelessly to provide educational opportunities and healthcare access to underserved communities around the world.
              </p>
            </div>
            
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
                  <h3 className="text-xl font-semibold text-primary mb-3">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower communities through education, healthcare, and sustainable development initiatives that create lasting positive change and opportunity.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where every individual has access to quality education and healthcare, regardless of their geographical or economic circumstances.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Our Values</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Integrity, sustainability, community empowerment, and transparent impact measurement guide everything we do.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Areas */}
      <section className="py-20 gradient-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Impact Areas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We focus on sustainable development across multiple sectors to create comprehensive change.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Education</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Providing quality educational resources, teacher training, and infrastructure development to underserved communities.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Healthcare</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Delivering essential healthcare services, medical training, and health education to improve community wellbeing.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">Sustainable Development</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Building sustainable infrastructure and economic opportunities that create long-term positive impact.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
