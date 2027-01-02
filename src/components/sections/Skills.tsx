import { motion } from "framer-motion";
import { skills } from "@/data/skills";

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies and tools I work with to build modern web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="max-w-4xl mx-auto">
            <motion.div
                            initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="card-gradient border border-border rounded-xl p-4 text-center hover:border-primary/50 hover:shadow-glow transition-all duration-300">
                    <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-xs font-display text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
        </div>
      </div>
    </section>
  );
};
