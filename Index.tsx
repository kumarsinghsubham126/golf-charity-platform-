import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Trophy, ArrowRight, Zap, Target, Gift, Users, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import charityHealth from "@/assets/charity-health.jpg";
import charityOcean from "@/assets/charity-ocean.jpg";
import charityEducation from "@/assets/charity-education.jpg";
import prizeTrophy from "@/assets/prize-trophy.jpg";

const steps = [
  { icon: Zap, title: "Subscribe", desc: "Choose a plan and join the community of players making a difference." },
  { icon: Target, title: "Enter Scores", desc: "Log your round scores and track your progress over time." },
  { icon: Gift, title: "Win Rewards", desc: "Match draw numbers to win exciting prizes every month." },
  { icon: Heart, title: "Support Charity", desc: "A portion of every subscription goes to the cause you choose." },
];

const charities = [
  { name: "Children's Health Fund", category: "Healthcare", raised: "£24,500", image: charityHealth },
  { name: "Ocean Conservation Trust", category: "Environment", raised: "£18,200", image: charityOcean },
  { name: "Education Without Borders", category: "Education", raised: "£31,800", image: charityEducation },
];

const stats = [
  { value: "£74,500", label: "Total Donated" },
  { value: "2,400+", label: "Active Members" },
  { value: "156", label: "Winners So Far" },
  { value: "12", label: "Partner Charities" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-emerald/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative container text-center px-4 pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium mb-8 bg-primary/5 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" /> Where Sport Meets Purpose
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]"
          >
            Play. Win.{" "}
            <span className="gradient-text">Give Back.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Subscribe, enter your scores, win monthly prizes — and make a real difference for charities you care about. Every round counts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/auth">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary px-10 py-6 text-base font-semibold">
                Subscribe Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/results">
              <Button size="lg" variant="outline" className="border-border/60 hover:bg-secondary/50 text-foreground px-10 py-6 text-base backdrop-blur-sm">
                View Latest Draw
              </Button>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-20 glass-card p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-2xl md:text-3xl font-bold gradient-text">{s.value}</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-28 relative">
        <div className="container px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center mb-16">
            <motion.span variants={fadeUp} custom={0} className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">Simple Process</motion.span>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-5xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-lg mx-auto text-lg">
              Four simple steps to play, win, and give back.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                className="glass-card-hover p-8 text-center group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-xs text-primary/60 font-semibold tracking-widest uppercase">Step {i + 1}</span>
                <h3 className="font-display text-xl font-semibold mt-2 mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Charities */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-secondary/20 to-secondary/10" />
        <div className="container px-4 relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="text-center mb-16">
            <motion.span variants={fadeUp} custom={0} className="inline-block text-emerald text-sm font-medium tracking-wider uppercase mb-3">Making Impact</motion.span>
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Charities</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-lg mx-auto text-lg">
              Your participation directly supports these incredible organizations.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {charities.map((charity, i) => (
              <motion.div
                key={charity.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                className="glass-card-hover overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={charity.image} alt={charity.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy" width={640} height={640}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-emerald/20 text-emerald text-xs font-medium border border-emerald/30 backdrop-blur-sm">
                      {charity.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold mb-4">{charity.name}</h3>
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-sm text-muted-foreground">Total Raised</span>
                    <span className="font-display font-bold text-primary text-lg">{charity.raised}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Prize */}
      <section className="py-28">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden max-w-4xl mx-auto"
          >
            <div className="absolute inset-0">
              <img src={prizeTrophy} alt="" className="w-full h-full object-cover" loading="lazy" width={800} height={512} />
              <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
            </div>
            <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs font-medium mb-6 bg-primary/5">
                  <Trophy className="h-3.5 w-3.5" /> Monthly Prize Pool
                </span>
                <p className="text-6xl md:text-7xl font-display font-bold gradient-text mb-4">£10,000</p>
                <p className="text-muted-foreground mb-8 text-lg">
                  Next draw on <span className="text-foreground font-medium">April 30th</span>. Subscribe now to enter your scores and compete for the grand prize.
                </p>
                <Link to="/auth">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary px-10 py-6 text-base font-semibold">
                    Enter Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial / CTA */}
      <section className="py-20 border-t border-border/50">
        <div className="container px-4 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <Users className="h-8 w-8 text-primary mx-auto mb-6" />
            <p className="text-xl md:text-2xl font-display leading-relaxed mb-6 text-foreground/90">
              "I've won twice and knowing my subscription supports children's healthcare makes every round more meaningful."
            </p>
            <p className="text-muted-foreground font-medium">— Sarah M., Premium Member</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 bg-secondary/10">
        <div className="container px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-lg">CharitySwing</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link to="/results" className="hover:text-foreground transition-colors">Results</Link>
            <Link to="/auth" className="hover:text-foreground transition-colors">Login</Link>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 CharitySwing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
