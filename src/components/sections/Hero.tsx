import { motion } from 'framer-motion';
import { ChevronDown, Briefcase, BookOpen, Users, ThumbsUp, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroPortrait } from './HeroPortrait';

const highlights = [
  { icon: Briefcase, title: '4 Years of', subtitle: 'Experience' },
  { icon: BookOpen, title: 'Great', subtitle: 'Self-Learning' },
  { icon: Users, title: 'A Team', subtitle: 'Player' },
  { icon: Sparkles, title: 'AI-Powered', subtitle: 'Development' },
];

export const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative pt-20 overflow-x-clip">
      <div className="container mx-auto px-4">
        {/* On mobile: greeting, photo, details. On desktop the photo sits beside both text blocks. */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-x-12 lg:gap-y-0 items-center">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left lg:col-start-1 lg:row-start-1 lg:self-end"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-display text-muted-foreground mb-2 text-2xl md:text-3xl"
            >
              Hi, I'm
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-4"
            >
              <span className="gradient-text">Asaf!</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="font-display text-primary text-base md:text-lg mb-4"
            >
              Moving up, one commit at a time.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-xl md:text-2xl text-foreground lg:mb-6"
            >
              I'm a <span className="text-primary font-semibold">Front End Developer.</span>
            </motion.p>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-last text-center lg:text-left lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-muted-foreground text-lg mb-4 max-w-lg mx-auto lg:mx-0"
            >
              Well-versed in numerous programming languages including{' '}
              <span className="text-foreground italic">React JS, Vue.js, JavaScript, CSS</span> and more.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Proficient in leveraging <span className="text-primary font-medium">AI-assisted development tools</span> to 
              accelerate workflows, enhance code quality, and deliver innovative solutions efficiently.
            </motion.p>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.subtitle}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-sm text-muted-foreground font-display">{item.title}</p>
                  <p className="text-sm font-semibold text-foreground">{item.subtitle}</p>
                  <item.icon className="w-8 h-8 mx-auto mt-2 text-primary" />
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <Button variant="hero" size="lg" asChild>
                <a href="#portfolio" className="gap-2">
                  Let's Start
                  <ChevronDown className="w-5 h-5 animate-bounce" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center lg:justify-end lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-accent/10 blur-3xl rounded-full transform scale-75 animate-pulse-glow" />
              
              <div className="relative z-10">
                <HeroPortrait />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#portfolio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer hover:text-primary transition-colors"
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground animate-bounce hover:text-primary" />
      </motion.a>
    </section>
  );
};
