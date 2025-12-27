import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Hammer, Wrench, Zap, PaintBucket, Home, HardHat } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Renovations",
    description: "Complete home makeovers, room additions, and structural modifications tailored to your vision.",
    image: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=2071&auto=format&fit=crop"
  },
  {
    icon: Hammer,
    title: "Kitchen Remodeling",
    description: "Custom cabinetry, countertops, backsplashes, and modern appliance installation.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: PaintBucket,
    title: "Interior & Exterior Painting",
    description: "Professional painting services with premium materials for a flawless, lasting finish.",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Zap,
    title: "Electrical Services",
    description: "Wiring, panel upgrades, lighting installation, and safety inspections by certified electricians.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
  },
  {
    icon: Wrench,
    title: "Plumbing Solutions",
    description: "Leak repairs, pipe installation, fixture updates, and emergency plumbing services.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: HardHat,
    title: "Commercial Construction",
    description: "Office build-outs, retail space renovation, and facility maintenance for businesses.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-primary py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-display text-white mb-6">Our Services</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            We provide comprehensive construction and maintenance solutions with a focus on quality, safety, and reliability.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 group border-border/50">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute bottom-4 left-4 z-20 bg-accent text-primary p-2 rounded-lg shadow-lg">
                    <service.icon className="w-6 h-6" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-display mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <Button variant="outline" className="w-full border-primary/20 hover:bg-primary hover:text-white group-hover:border-primary transition-all uppercase tracking-wide font-bold">
                      Get Quote
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display text-primary mb-4">Common Questions</h2>
            <div className="h-1 w-16 bg-accent mx-auto" />
          </div>
          
          <div className="space-y-6">
            {[
              { q: "Do you offer free estimates?", a: "Yes, we provide completely free, detailed estimates for all potential projects." },
              { q: "Are you licensed and insured?", a: "Absolutely. We are fully licensed, bonded, and insured for both residential and commercial work." },
              { q: "What areas do you serve?", a: "We serve the entire metropolitan area and surrounding suburbs within a 50-mile radius." },
              { q: "Do you handle permits?", a: "Yes, we handle all necessary permitting and inspections as part of our full-service approach." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-border">
                <h4 className="font-bold text-lg text-primary mb-2">{faq.q}</h4>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
