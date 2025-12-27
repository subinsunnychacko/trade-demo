import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    id: 1,
    title: "Modern Kitchen Renovation",
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1556912173-3db9963eecc4?q=80&w=2070&auto=format&fit=crop",
    tags: ["Cabinetry", "Lighting", "Flooring"]
  },
  {
    id: 2,
    title: "Master Bathroom Spa",
    category: "Bathroom",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2070&auto=format&fit=crop",
    tags: ["Tile Work", "Plumbing", "Design"]
  },
  {
    id: 3,
    title: "Outdoor Living Space",
    category: "Exterior",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?q=80&w=2070&auto=format&fit=crop",
    tags: ["Decking", "Landscaping", "Patio"]
  },
  {
    id: 4,
    title: "Corporate Office Remodel",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    tags: ["Partitions", "Electrical", "HVAC"]
  },
  {
    id: 5,
    title: "Luxury Living Room",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    tags: ["Painting", "Molding", "Flooring"]
  },
  {
    id: 6,
    title: "Custom Staircase",
    category: "Carpentry",
    image: "https://images.unsplash.com/photo-1513161455079-7dc1de15ef3e?q=80&w=1976&auto=format&fit=crop",
    tags: ["Woodwork", "Railing", "Finish"]
  }
];

const categories = ["All", "Kitchen", "Bathroom", "Interior", "Exterior", "Commercial"];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(
    p => filter === "All" || p.category === filter
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary py-20 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-display text-white mb-6">Our Work</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Browse our portfolio of completed projects. We take pride in every detail.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
                filter === cat
                  ? "bg-accent text-primary shadow-lg scale-105"
                  : "bg-white text-muted-foreground border border-border hover:border-accent hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={project.id}
              className="group relative rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold font-display mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-accent/90 text-primary font-bold hover:bg-accent">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
