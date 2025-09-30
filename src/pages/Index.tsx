import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, CheckCircle2, Users, Award, Heart, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-cattle.jpg";
import productImage from "@/assets/cattle-feed.jpg";
import sarkiPendImage from "@/assets/SarkiPend.jpg";
import shengdanaPendImage from "@/assets/ShengdanaPend.jpg";
import sugrasImage from "@/assets/Sugras.jpg";
import makkaChunniImage from "@/assets/MakkaChunni.jpg";
import makkaImage from "@/assets/Makka.jpg";
import ddgsImage from "@/assets/DDGS.jpg";
import harbaraChunniImage from "@/assets/HarbaraChunni.jpg";

const products = [
  { name: "Sarki Pend", description: "Premium quality cattle feed pellets for optimal nutrition", image: sarkiPendImage },
  { name: "Shengdana Pend", description: "Rich in protein groundnut-based cattle feed", image: shengdanaPendImage },
  { name: "Baramati Sugras", description: "High-quality sugarcane-based nutritious feed", image: sugrasImage },
  { name: "Makka Chunni", description: "Corn-based feed for enhanced energy and growth", image: makkaChunniImage },
  { name: "Harbara Chunni", description: "Gram-based nutritious feed for healthy cattle", image: harbaraChunniImage },
  { name: "DDGS", description: "Distillers Dried Grains with Solubles for maximum nutrition", image: ddgsImage },
  { name: "Makka", description: "Pure corn feed for superior cattle health", image: makkaImage },
];

const benefits = [
  "Premium Quality Products",
  "Trusted by Local Farmers",
  "Competitive Pricing",
  "Expert Guidance Available",
  "Timely Delivery",
  "Fresh Stock Guaranteed",
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        
        <div className="container relative z-10 text-center text-primary-foreground px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Bhandari Trading Company
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
            Your Trusted Partner for Premium Quality Cattle Feed
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </Button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30" id="about">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">About Us</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your trusted partner in quality cattle nutrition
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-primary">Who We Are</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Bhandari Trading Company has been serving the agricultural community with premium quality cattle feed products. Located in the heart of Majalgaon, we understand the needs of local farmers and livestock owners.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to quality and customer satisfaction has made us a trusted name in the cattle feed industry. We source the finest ingredients to ensure your livestock receives the nutrition they need to thrive.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
                <CardHeader className="space-y-3">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">∞</CardTitle>
                  <CardDescription>Happy Customers</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
                <CardHeader className="space-y-3">
                  <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Award className="h-8 w-8 text-secondary" />
                  </div>
                  <CardTitle className="text-lg">Premium</CardTitle>
                  <CardDescription>Quality Products</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
                <CardHeader className="space-y-3">
                  <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                    <Heart className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Dedicated</CardTitle>
                  <CardDescription>Customer Support</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
                <CardHeader className="space-y-3">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Growing</CardTitle>
                  <CardDescription>Steadily Forward</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-[var(--shadow-card)]">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">Our Mission</h3>
            <p className="text-lg text-card-foreground leading-relaxed text-center max-w-3xl mx-auto">
              To provide farmers and livestock owners with the highest quality cattle feed products at competitive prices, while ensuring exceptional customer service and building long-lasting relationships within our agricultural community.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4" id="products">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Providing the highest quality cattle feed to help your livestock thrive
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <Card 
                key={index}
                className="group hover:shadow-[var(--shadow-hover)] transition-all duration-300 border-2 hover:border-primary/50"
              >
                <div className="aspect-square overflow-hidden rounded-t-lg bg-muted">
                  <img 
                    src={product.image || productImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-primary">{product.name}</CardTitle>
                  <CardDescription className="text-base">
                    {product.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Why Choose Us</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Committed to providing the best for your cattle
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 bg-card p-6 rounded-xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all duration-300"
              >
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                <span className="text-lg font-medium text-card-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-primary/5" id="contact">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Contact Us</h2>
            <p className="text-xl text-muted-foreground">
              Get in touch with us for all your cattle feed needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
              <CardHeader className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Location</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Old Mondha, Near Ganpati Mandir<br />
                  Infront of Bappa Shree Urban<br />
                  Majalgaon
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
              <CardHeader className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Phone className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-xl">Phone</CardTitle>
                <CardDescription className="text-base">
                  <a 
                    href="tel:+919405009332"
                    className="text-primary hover:text-primary/80 transition-colors font-medium text-lg"
                  >
                    +91 9405009332
                  </a>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300">
              <CardHeader className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                  <Mail className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Email</CardTitle>
                <CardDescription className="text-base">
                  <a 
                    href="mailto:bhandaritradingcompany@gmail.com"
                    className="text-primary hover:text-primary/80 transition-colors font-medium break-all"
                  >
                    bhandaritradingcompany@gmail.com
                  </a>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Location Map */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-4 text-foreground text-center">Location</h3>
            <div className="rounded-xl overflow-hidden shadow-[var(--shadow-card)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d964848.4454674863!2d76.21069513911978!3d19.15413676006548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdab1bfb3b2b34b%3A0x393cf89958c85570!2sBhandari%20Enterprises!5e0!3m2!1sen!2sin!4v1759260447704!5m2!1sen!2sin"
                className="w-full h-[450px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bhandari Enterprises Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">Bhandari Trading Company</h3>
          <p className="text-primary-foreground/90">
            Quality Cattle Feed Solutions Since Establishment
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
