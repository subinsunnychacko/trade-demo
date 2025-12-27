import { motion } from "framer-motion";
import { CheckCircle2, Users, Target, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-display text-white mb-8">
              Building Trust Since 2005
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              ProBuild was founded with a simple mission: to provide reliable, high-quality construction services with transparent communication. Two decades later, we're still delivering on that promise.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: Target, title: "Our Mission", text: "To deliver exceptional craftsmanship on every project, regardless of size." },
            { icon: Users, title: "Our Team", text: "A dedicated group of certified professionals passionate about building." },
            { icon: Shield, title: "Our Values", text: "Safety, integrity, and quality are the pillars of everything we do." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-accent"
            >
              <div className="w-14 h-14 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display text-primary mb-4">{item.title}</h3>
              <p className="text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-display text-primary mb-6">Why Choose ProBuild?</h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                We understand that construction projects can be stressful. That's why we've developed a client-centered process that keeps you informed and involved at every stage.
              </p>
              <div className="space-y-4">
                {[
                  "Transparent Pricing - No hidden fees",
                  "Licensed & Insured for your protection",
                  "Dedicated Project Managers",
                  "5-Year Workmanship Warranty",
                  "Clean & Safe Job Sites"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="text-accent w-6 h-6 flex-shrink-0" />
                    <span className="text-primary font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
             {/* Construction team meeting */}
            <img 
              src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=2070&auto=format&fit=crop" 
              alt="Team Meeting" 
              className="rounded-2xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-accent/20 rounded-2xl z-0" />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Projects Completed", value: "500+" },
            { label: "Years in Business", value: "18" },
            { label: "Team Members", value: "45" },
            { label: "Awards Won", value: "12" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-secondary/30 rounded-xl">
              <div className="text-4xl md:text-5xl font-display text-primary font-bold mb-2">{stat.value}</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wide text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
