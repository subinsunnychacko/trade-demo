import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Star, ShieldCheck, Clock, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description: "Fully certified professionals for your peace of mind and protection.",
  },
  {
    icon: Clock,
    title: "On-Time Completion",
    description: "We respect your time and stick to the schedule we promise.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description: "Superior craftsmanship backed by our satisfaction warranty.",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    text: "ProBuild transformed our outdated kitchen into a modern masterpiece. The team was professional, clean, and finished ahead of schedule!",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    text: "Reliable commercial contractors are hard to find. ProBuild delivered exceptional quality for our office renovation. Highly recommended.",
  },
  {
    name: "Emily Davis",
    role: "Real Estate Agent",
    text: "I recommend ProBuild to all my clients. Whether it's a quick fix or a major remodel, they always deliver quality work.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-primary overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-20">
           {/* construction blueprint geometric pattern */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-block bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-accent font-bold uppercase text-sm tracking-wider">
                Premier Construction Services
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-tight">
              Building Your Vision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">
                With Precision
              </span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-2xl leading-relaxed">
              From residential renovations to commercial builds, we deliver quality craftsmanship 
              that stands the test of time. Your trusted partner in construction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-accent text-primary hover:bg-white hover:text-primary font-bold text-lg px-8 py-6 uppercase tracking-wide">
                  Get Free Quote
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-primary font-bold text-lg px-8 py-6 uppercase tracking-wide">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background relative z-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <feature.icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl mb-3 text-primary">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display text-primary mb-4">Our Expertise</h2>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl group"
            >
              {/* renovation construction worker measuring */}
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop" 
                alt="Construction Work" 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {[
                "Full Home Renovations",
                "Kitchen & Bath Remodeling",
                "Electrical & Plumbing Services",
                "Custom Carpentry & Woodwork",
                "Commercial Build-Outs",
                "Exterior Siding & Roofing"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-border/50 hover:border-accent/50 transition-colors">
                  <div className="flex-shrink-0 bg-accent/10 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-lg font-medium text-primary">{item}</span>
                </div>
              ))}
              
              <div className="pt-4">
                <Link href="/services">
                  <Button className="group bg-primary text-white hover:bg-primary/90 px-8 py-6 text-lg uppercase tracking-wide w-full sm:w-auto">
                    View All Services
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display text-white mb-4">Client Testimonials</h2>
            <p className="text-white/60">What our clients say about our work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="flex text-accent mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-white/80 mb-6 leading-relaxed italic">"{t.text}"</p>
                <div>
                  <div className="font-bold text-white text-lg">{t.name}</div>
                  <div className="text-accent text-sm uppercase tracking-wider">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display text-primary mb-6">Ready to Start Your Project?</h2>
          <p className="text-primary/80 text-xl mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and estimate. Let's build something great together.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-xl px-12 py-8 uppercase font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
              Get Your Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
