/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Mail, 
  MapPin, 
  Target, 
  Users, 
  MessageSquare, 
  Award, 
  Globe,
  ExternalLink,
  QrCode,
  Upload
} from 'lucide-react';

import bioImg from './assets/images/regenerated_image_1778650381679.webp';
import heroImg from './assets/images/regenerated_image_1778650379900.webp';
import surveyQrImg from './assets/images/regenerated_image_1778652393363.webp';
import slide2 from './assets/images/regenerated_image_1778650204987.webp';
import slide3 from './assets/images/regenerated_image_1778650206898.webp';

import { useEffect } from 'react';
import type { Key } from 'react';

// --- Components ---

const SurveyQR = () => (
  <div className="hover:scale-105 transition-transform cursor-pointer group relative">
    <div className="relative w-32 h-32 md:w-36 md:h-36 flex items-center justify-center">
      <img 
        src={surveyQrImg} 
        alt="Survey QR Code" 
        className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="mt-2 flex items-center justify-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
      <ExternalLink className="w-3 h-3 text-white" />
      <span className="text-[10px] font-bold uppercase tracking-tight text-white">Scan to Start</span>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/70 backdrop-blur-md rounded-full px-8 py-3 border border-white/20 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold leading-none">CCB</span>
        </div>
        <span className="font-serif font-semibold tracking-tight text-lg hidden sm:block">Canberra Branding</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium opacity-70">
        <a href="#about" className="hover:opacity-100 transition-opacity">About</a>
        <a href="#objectives" className="hover:opacity-100 transition-opacity">Objectives</a>
        <a href="#involvement" className="hover:opacity-100 transition-opacity">Get Involved</a>
        <a href="#faq" className="hover:opacity-100 transition-opacity">FAQs</a>
      </div>
      <a 
        href="#involvement" 
        className="bg-brand-accent text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-muted transition-colors"
        id="cta-nav"
      >
        Participate
      </a>
    </div>
  </nav>
);

const Hero = () => {
  const images = [heroImg, slide2, slide3];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-brand-muted mb-6 block">Visual Communication Research</span>
            <h1 className="text-5xl md:text-7xl font-light leading-[1.1] mb-8" style={{ fontFamily: 'Verdana, sans-serif' }} id="hero-title">
              Welcome to the <br />
              <span className="italic" style={{ fontFamily: 'Times New Roman, serif' }}>Canberra City</span> <br />
              Branding Research Project
            </h1>
            <p className="text-lg text-brand-ink/70 leading-relaxed max-w-xl mb-10">
              Exploring how residents perceive and interpret the visual identity of Canberra through its city branding. 
              A PhD study at the University of Canberra.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://uoc.syd1.qualtrics.com/jfe/form/SV_cYqbfkr9l8ACwlw" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-accent text-white px-10 py-4 rounded-full font-bold hover:bg-brand-accent/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-brand-accent/25 flex items-center gap-2 group"
                id="hero-primary-cta"
              >
                Take the Survey <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a 
                href="#about" 
                className="border border-brand-accent text-brand-accent px-8 py-4 rounded-full font-medium hover:bg-brand-accent/5 transition-all"
                id="hero-secondary-cta"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl w-full aspect-[3/4]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  src={images[currentSlide]}
                  alt={`Canberra Cityscape ${currentSlide + 1}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              {/* Progress indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {images.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="absolute -bottom-10 -left-6 bg-white/95 backdrop-blur-sm p-7 rounded-[32px] shadow-2xl shadow-brand-accent/15 border border-brand-accent/5 max-w-[250px] z-30">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-brand-accent/10 rounded-xl">
                  <Target className="w-4 h-4 text-brand-accent" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-muted">Research Focus</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-brand-ink/90 tracking-tight">
                Understanding Canberra city branding through resident perception.
              </p>
            </div>
          </motion.div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-muted/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-24 bg-brand-accent/5 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl mb-10" style={{ fontFamily: 'Verdana, sans-serif' }}>About the Project</h2>
        <div className="text-brand-ink/80 text-lg leading-relaxed space-y-6 text-left">
          <p>
            This research project, conducted as part of a PhD study at the University of Canberra, explores how residents perceive and interpret the visual identity of Canberra through its city branding.
          </p>
          <p>
            The study focuses on visual communication branding such as logos, slogans, colour schemes, and promotional materials, aiming to assess how effectively these elements represent the city’s identity from the perspective of local residents.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const Objectives = () => {
  const items = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Interpretation",
      text: "Explore how residents interpret and evaluate visual communication elements of Canberra’s branding."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Response",
      text: "Examine emotional responses to these visual branding elements and their alignment with city identity."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Congruity",
      text: "Investigate the relationship between brand–identity congruity and place brand attachment."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Influence",
      text: "Assess how place brand attachment influences residents’ city brand ambassadorial behaviour."
    }
  ];

  return (
    <section id="objectives" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <div className="max-w-2xl">
          <span className="uppercase tracking-[0.2em] text-xs font-bold text-brand-muted mb-4 block">Purpose</span>
          <h2 className="text-4xl md:text-5xl" style={{ fontFamily: 'Verdana, sans-serif' }}>Research Objectives</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-8 bg-white rounded-[32px] border border-brand-ink/5 hover:border-brand-accent/20 transition-all group"
            id={`obj-card-${index}`}
          >
            <div className="w-12 h-12 bg-brand-accent/5 rounded-2xl flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-accent group-hover:text-white transition-colors">
              {item.icon}
            </div>
            <h3 className="text-xl mb-4">{item.title}</h3>
            <p className="text-brand-ink/70 text-sm leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Involvement = () => (
  <section id="involvement" className="py-24 px-6 bg-brand-accent text-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl mb-6" style={{ fontFamily: 'Verdana, sans-serif' }}>Get Involved</h2>
        <p className="text-white/70 max-w-2xl mx-auto">Your voice shapes the future of Canberra's branding. Participate in our study and win rewards.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Survey */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-lg p-10 rounded-[40px] border border-white/10"
          id="participation-survey"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-[10px] uppercase tracking-widest font-bold mb-4">Phase 1</span>
              <h3 className="text-3xl mb-4 font-serif">Survey Participation</h3>
            </div>
            <SurveyQR />
          </div>
          <p className="text-white/80 mb-8 leading-relaxed">
            We’re inviting Canberra residents aged 15–64 to complete a short anonymous survey. 
            It takes about 10–15 minutes, and your input will help shape our understanding of city branding.
          </p>
          <div className="flex items-center gap-4 mb-10 bg-white/5 p-4 rounded-2xl">
            <Award className="w-6 h-6 text-brand-paper" />
            <p className="text-sm font-medium">As a thank you, enter a draw to win one of <span className="text-white font-bold">five $100 gift cards</span>.</p>
          </div>
          <a 
            href="https://uoc.syd1.qualtrics.com/jfe/form/SV_cYqbfkr9l8ACwlw"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-white text-brand-accent py-5 rounded-full font-extrabold hover:bg-brand-paper transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 shadow-lg shadow-black/10"
          >
            Start Survey Now <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Focus Group */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-brand-dark p-10 rounded-[40px] border border-white/5"
          id="participation-focus"
        >
          <span className="inline-block px-3 py-1 bg-brand-accent/30 rounded-full text-[10px] uppercase tracking-widest font-bold mb-4">Phase 2</span>
          <h3 className="text-3xl mb-4 font-serif">Focus Group Participation</h3>
          <p className="text-white/70 mb-8 leading-relaxed">
            Would you like to share your views in more detail? Join a 60-minute online focus group via Teams.
            Please note: You must complete the survey first to register interest.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 bg-brand-accent flex-shrink-0 mt-1 rounded-full flex items-center justify-center text-[10px]">1</div>
              <span className="text-sm text-white/80">Seeking 12–16 participants in total.</span>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-5 h-5 bg-brand-accent flex-shrink-0 mt-1 rounded-full flex items-center justify-center text-[10px]">2</div>
              <span className="text-sm text-white/80">Receive a <span className="text-white font-bold">$50 gift card</span> for your time.</span>
            </li>
          </ul>
          <button className="w-full border border-white/20 text-white py-4 rounded-full font-bold hover:bg-white/5 transition-colors opacity-50 cursor-not-allowed">
            Unlocked After Survey
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);

const ResearcherBio = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img 
          src={bioImg} 
          alt="Zhihong Gong" 
          className="rounded-[40px] aspect-[4/5] object-cover"
          style={{ width: '463.5px' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute -bottom-8 -right-8 bg-brand-paper p-8 rounded-[32px] border border-brand-ink/5 shadow-xl hidden md:block">
          <p className="italic-serif text-xl mb-1">Zhihong Gong</p>
          <p className="text-xs uppercase tracking-widest font-bold opacity-50">PhD Candidate</p>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="uppercase tracking-[0.2em] text-xs font-bold text-brand-muted mb-4 block">Meet the Researcher</span>
        <h2 className="text-4xl md:text-5xl mb-8" style={{ fontFamily: 'Verdana, sans-serif' }}>Zhihong (Tess) Gong</h2>
        <div className="text-brand-ink/80 space-y-6 leading-relaxed">
          <p>
            I am a PhD candidate in the Faculty of Arts and Design at the University of Canberra. 
            I hold a degree in Visual Communication Design and have previously worked in branding strategy agencies, 
            specialising in developing visual identities for organisations and cities.
          </p>
          <p>
            My professional background has given me a deep understanding of how branding communicates meaning—not just 
            in one direction, but as a two-way dialogue between an organisation and its audience.
          </p>
          <p>
            Now, through my doctoral research, I’m exploring how visual branding influences the way residents perceive 
            and connect with their city. I’m particularly interested in how logos, colour palettes, and slogans shape 
            identity and belonging in urban environments like Canberra.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const Quote = () => (
  <section className="py-32 bg-brand-dark text-brand-paper text-center px-6 relative overflow-hidden">
    <div className="max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="italic-serif text-3xl md:text-5xl leading-tight mb-8">
          “Branding is a mode of communication, and communication is always a two-way process.”
        </h2>
        <p className="uppercase tracking-[0.3em] font-bold text-sm opacity-50">— Edmund Burke</p>
      </motion.div>
    </div>
    {/* Decorative background text */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif font-black text-white/[0.03] whitespace-nowrap pointer-events-none uppercase italic">
      Communication
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string, key?: Key }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-ink/10 last:border-0 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-8 text-left hover:text-brand-accent transition-colors"
      >
        <h3 className="text-lg md:text-xl font-medium pr-8">{question}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 opacity-40" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="pb-8 text-brand-ink/70 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "Is the research anonymous?",
      answer: "Yes. Survey responses are anonymous, and contact details are collected separately if you opt into a prize draw or focus group."
    },
    {
      question: "Who is conducting this study?",
      answer: "Tess Gong, a PhD candidate at the University of Canberra. You can contact her at tess.zhihong@canberra.edu.au."
    },
    {
      question: "How are participants selected for focus groups?",
      answer: "Selection will take into account participants’ availability, residency duration, and ability to engage in an online discussion format. Selected participants will then be assigned to one of two groups based on their length of residency in Canberra."
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <span className="uppercase tracking-[0.2em] text-xs font-bold text-brand-muted mb-4 block">Information</span>
        <h2 className="text-4xl md:text-5xl" style={{ fontFamily: 'Verdana, sans-serif' }}>Frequently Asked Questions</h2>
      </div>
      <div className="bg-white rounded-[40px] p-8 md:p-12 border border-brand-ink/5 shadow-sm">
        {faqs.map((faq, index) => (
          <FAQItem key={index} {...faq} />
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 bg-brand-paper border-t border-brand-ink/10">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold leading-none">CCB</span>
            </div>
            <span className="font-serif font-semibold tracking-tight text-xl">Canberra Branding</span>
          </div>
          <p className="text-brand-ink/60 text-sm max-w-xs mb-8">
            A PhD research project exploring the visual identity of Australia's capital city through resident perception.
          </p>
        </div>
        
        <div>
          <h4 className="uppercase tracking-[0.1em] text-xs font-bold mb-8">Contact</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-brand-muted shrink-0" />
              <div>
                <p className="text-sm font-medium mb-0.5">Tess Gong</p>
                <a href="mailto:tess.zhihong@canberra.edu.au" className="text-sm opacity-60 hover:text-brand-accent transition-colors">tess.zhihong@canberra.edu.au</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-brand-muted shrink-0" />
              <div>
                <p className="text-sm font-medium mb-0.5">University of Canberra</p>
                <p className="text-sm opacity-60">Faculty of Arts and Design</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="uppercase tracking-[0.1em] text-xs font-bold mb-8">Quick Links</h4>
          <div className="grid grid-cols-2 gap-4">
            <a href="#about" className="text-sm opacity-60 hover:text-brand-accent transition-colors">About</a>
            <a href="#objectives" className="text-sm opacity-60 hover:text-brand-accent transition-colors">Objectives</a>
            <a href="#involvement" className="text-sm opacity-60 hover:text-brand-accent transition-colors">Participate</a>
            <a href="#faq" className="text-sm opacity-60 hover:text-brand-accent transition-colors">FAQs</a>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-brand-ink/5 gap-6">
        <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 text-center md:text-left">
          © 2026 Canberra City Branding Research Project. PhD Dissertation Study.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-[10px] uppercase tracking-widest font-bold opacity-30 hover:opacity-100">Privacy Policy</a>
          <a href="#" className="text-[10px] uppercase tracking-widest font-bold opacity-30 hover:opacity-100">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Objectives />
        <Involvement />
        <ResearcherBio />
        <Quote />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
