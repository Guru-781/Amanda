import { motion } from "motion/react";
import { Mail, Linkedin, Github, Download, ChevronRight, ExternalLink, MapPin, Award, BookOpen, Briefcase, Code, Terminal, BrainCircuit, CheckCircle2, X } from "lucide-react";
import React, { useState } from "react";

// --- Components ---

const ResumeModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-8 md:p-12"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="space-y-8">
          <div className="border-b border-slate-100 pb-8 flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">AMANDA DAWN BEARDEN</h2>
              <p className="text-slate-500 font-medium mt-1">Senior Software Engineer | AI Training Specialist</p>
              <div className="flex gap-4 mt-3 text-sm text-slate-600">
                <span className="flex items-center gap-1"><MapPin size={14}/> Wichita, KS</span>
                <span className="flex items-center gap-1"><Mail size={14}/> amandabearden45@gmail.com</span>
              </div>
            </div>
            <button 
              onClick={() => window.print()}
              className="btn-primary text-xs py-2 px-4 whitespace-nowrap"
            >
              Print / Save as PDF <Download size={14} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Professional Summary</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Experienced Software engineer of 6+ years. Master of Science in Software engineering. Trained as an AI specialist on AI training, data annotation, and verification of code correctness on Appen and Uber AI Solutions. Proficient at working with large multi-module codebases in Python, JavaScript, TypeScript, Go, and C++.
                </p>
              </section>

              <section>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Experience</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900">Artificial Intelligence Software engineer contractor</h4>
                      <span className="text-xs font-bold text-slate-400">Jan 2026 — Pres</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">Uber AI Solutions (Remote)</p>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1">
                      <li>Work with research scientists to fix shortcomings in AI-generated code, increasing model accuracy by 22% on Python and Go tasks.</li>
                      <li>Write code and test features on large multi-module codebases with more than 50,000 lines.</li>
                      <li>Lead code annotation programs for autonomous systems simulation projects.</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900">AI Training and Data Annotation Contributor</h4>
                      <span className="text-xs font-bold text-slate-400">June 2021 — Pres</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">Appen (Remote)</p>
                    <ul className="list-disc list-outside ml-4 text-xs text-slate-600 space-y-1">
                      <li>Trained AI agents for web development with Python, React, and TypeScript.</li>
                      <li>Prepared explicit reproducible model results, reasons and failure modes.</li>
                      <li>Mentored junior contributors on structured documentation standards.</li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Technical Skills</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Languages</p>
                    <p className="text-xs text-slate-700 font-medium">Python, JavaScript, TypeScript, Go, C++, Ruby, HTML5, CSS3</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Frameworks</p>
                    <p className="text-xs text-slate-700 font-medium">React, Node.js, Express, Flask, Gin</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">AI Training</p>
                    <p className="text-xs text-slate-700 font-medium">Prompt engineering, Response ranking, Edge case discovery, LLM Pipelines</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-bold text-slate-900">MS Software Engineering</p>
                    <p className="text-[11px] text-slate-500">UIUC · 2023</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">BS Computer Science</p>
                    <p className="text-[11px] text-slate-500">Wichita State · 2019</p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = ({ onOpenResume }: { onOpenResume: () => void }) => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="glass-nav">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-lg font-bold text-slate-900 leading-tight">Amanda Dawn Bearden</h1>
          <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Senior Software Engineer</p>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-[11px] font-bold text-slate-500 uppercase tracking-widest hover:text-blue-600 transition-colors">
              {link.name}
            </a>
          ))}
          <button onClick={onOpenResume} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-slate-800 transition-all">
            Download CV
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onOpenResume }: { onOpenResume: () => void }) => {
  return (
    <div className="flex flex-col items-center lg:items-start grow">
      <div className="text-center lg:text-left max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4"
        >
          Senior Software Engineer & AI Specialist
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm lg:text-base text-slate-600 mb-6"
        >
          6+ years of experience. Master of Science in Software Engineering. Expert in AI training, code correctness verification, and technical documentation for large-scale multi-module systems.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center lg:justify-start gap-4"
        >
          <button onClick={onOpenResume} className="btn-blue text-xs py-2 px-4 shadow-md">
            View My Resume <Briefcase size={14} />
          </button>
          <div className="flex items-center gap-2">
            <a href="https://linkedin.com/in/amanda-bearden" target="_blank" rel="noreferrer" className="p-2 bg-slate-100 rounded text-slate-600 hover:text-blue-600 transition-all">
              <Linkedin size={16} />
            </a>
            <a href="https://github.com/Guru-781" target="_blank" rel="noreferrer" className="p-2 bg-slate-100 rounded text-slate-600 hover:text-blue-600 transition-all">
              <Github size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};


const Skills = () => {
  const skillGroups = [
    { title: "Languages", icon: <Terminal size={14}/>, items: ["Python", "JavaScript", "TypeScript", "Go", "C++", "Ruby"] },
    { title: "AI Training", icon: <BrainCircuit size={14}/>, items: ["Prompt engineering", "LLM Pipelines", "Annotation", "Verification"] },
    { title: "Analysis", icon: <Code size={14}/>, items: ["Code navigation", "Dependency mapping", "Regression testing"] },
    { title: "Dev Tools", icon: <Briefcase size={14}/>, items: ["Git", "Docker", "Linux", "Jupyter", "Bash"] },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Skills & Stack</h3>
      <div className="space-y-4">
        {skillGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <p className="text-[10px] font-bold uppercase text-slate-500 flex items-center gap-1.5">
              {group.icon} {group.title}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Experience = () => {
  const experiences = [
    {
      company: "Uber AI Solutions",
      role: "AI Software Engineer Contractor",
      period: "2026 – Pres",
      description: "Increased model accuracy by 22% on Python/Go tasks. Leading code annotation for autonomous systems simulation.",
    },
    {
      company: "Appen",
      role: "AI Training Contributor",
      period: "2021 – Pres",
      description: "Trained AI agents for web development. Mentor junior contributors on structured documentation standards.",
    },
    {
      company: "Freelance",
      role: "Senior Software Engineer",
      period: "2020 – Pres",
      description: "Building full-stack apps with React/Node focused on documented code for AI dataset training.",
    },
    {
      company: "NetApp",
      role: "Software Engineer I",
      period: "2019 – 2021",
      description: "Reduced manual data processing time by 35%. Refactored legacy modules increasing test coverage to 78%.",
    },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Core Experience</h3>
      <div className="space-y-4">
        {experiences.map((exp, idx) => (
          <div key={idx} className="flex gap-4 group">
            <div className="text-[10px] font-bold text-blue-600 w-20 shrink-0 uppercase pt-1">{exp.period}</div>
            <div className="flex-1 border-b border-slate-100 pb-3 group-last:border-0 grow">
              <h4 className="text-sm font-bold text-slate-900">{exp.role} <span className="text-slate-400 font-medium">@</span> {exp.company}</h4>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Projects = () => {
  const featured = {
    title: "Causal Inference Engine",
    github: "https://github.com/Guru-781/causal-inference-engine",
    tags: ["Python", "Algorithms", "Research"],
    description: "Advanced engine designed for causal inference modeling and data analysis, focusing on high-accuracy predictive outcomes.",
  };

  const project = {
    title: "Multi-Module Correctness Audit",
    client: "Uber AI",
    tags: ["Go", "C++", "Python"],
    stats: "112 edge cases",
    description: "Conducted a comprehensive audit for Uber AI, identifying critical edge cases in complex Go/C++ repositories.",
  };

  return (
    <div className="h-full flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Featured Projects</h3>
          <span className="tag bg-blue-100 text-blue-700">Open Source</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h4 className="text-base font-bold text-slate-900">{featured.title}</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">{featured.description}</p>
            <div className="flex gap-2">
              {featured.tags.map(tag => (
                <span key={tag} className="text-[9px] font-bold text-blue-600">#{tag}</span>
              ))}
            </div>
            <a href={featured.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] font-bold text-primary hover:underline mt-2">
              View Repository <Github size={12}/>
            </a>
          </div>

          <div className="space-y-2 border-l border-slate-100 pl-6">
            <h4 className="text-base font-bold text-slate-900">{project.title}</h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">{project.description}</p>
            <div className="flex gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[9px] font-bold text-blue-600">#{tag}</span>
              ))}
            </div>
            <div className="text-[10px] font-bold text-slate-900 uppercase mt-2">Impact: {project.stats}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Education = () => {
  const education = [
    {
      degree: "Master of Science in Software Engineering",
      school: "University of Illinois Urbana-Champaign",
      year: "2023",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      school: "Wichita State University",
      year: "2019",
    },
  ];

  const certs = [
    { name: "Advanced Prompt Engineering for LLMs", issuer: "DeepLearning.AI", year: "2025" },
    { name: "Code Quality and Testing Professional", issuer: "Uber AI", year: "2024" },
    { name: "Data Annotation Best Practices", issuer: "Appen", year: "2022" },
  ];

  return (
    <section className="section-padding grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <BookOpen className="text-primary" /> Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div key={idx} className="border-l-2 border-primary/20 pl-6 py-2">
              <h3 className="text-lg font-bold">{edu.degree}</h3>
              <p className="text-gray-600">{edu.school}</p>
              <p className="text-sm font-semibold text-primary/60 mt-1">{edu.year}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <Award className="text-primary" /> Certifications
        </h2>
        <div className="space-y-6">
          {certs.map((cert, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="w-12 h-12 flex-shrink-0 bg-blue-50 text-primary flex items-center justify-center rounded-xl font-bold">
                {cert.year.slice(-2)}
              </div>
              <div>
                <h3 className="text-lg font-bold leading-tight">{cert.name}</h3>
                <p className="text-gray-600">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-xs font-bold text-blue-400 uppercase tracking-tighter mb-4">Get In Touch</h3>
      <form onSubmit={handleSubmit} className="space-y-3 flex-1">
        <input required type="text" placeholder="Name" className="w-full bg-slate-800 border-0 rounded p-2 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 text-white" />
        <input required type="email" placeholder="Email" className="w-full bg-slate-800 border-0 rounded p-2 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 text-white" />
        <textarea required rows={2} placeholder="Message" className="w-full bg-slate-800 border-0 rounded p-2 text-xs focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none placeholder:text-slate-500 text-white"></textarea>
        <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded text-xs hover:bg-blue-500 disabled:bg-slate-700 transition-all">
          {submitted ? "Sent!" : "Send Message"}
        </button>
      </form>
      
      <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
           <Mail size={12}/> amandabearden45@gmail.com
        </div>
      </div>
    </div>
  );
};

const EducationDetails = () => (
  <div className="space-y-6">
    <div>
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-4">Education</h3>
      <div className="space-y-3">
        <div className="border-l-2 border-blue-500 pl-3">
          <p className="text-[11px] font-bold">MS Software Engineering</p>
          <p className="text-[10px] text-slate-500">UIUC · 2023</p>
        </div>
        <div className="border-l-2 border-slate-200 pl-3">
          <p className="text-[11px] font-bold">BS Computer Science</p>
          <p className="text-[10px] text-slate-500">Wichita State · 2019</p>
        </div>
      </div>
    </div>
    <div>
      <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-4">Certificates</h3>
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Award className="text-blue-600" size={12}/>
          <p className="text-[10px] font-bold">Advanced Prompt Eng.</p>
        </div>
        <div className="flex items-center gap-2">
          <Award className="text-slate-400" size={12}/>
          <p className="text-[10px] font-bold">Code Quality Pro</p>
        </div>
      </div>
    </div>
  </div>
);

const Footer = () => {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center px-4 py-8 text-[11px] text-slate-400 font-medium">
      <div className="flex gap-4">
        <span>© 2026 Amanda Dawn Bearden</span>
        <div className="flex gap-2">
          <a href="#" className="hover:text-blue-600">LinkedIn</a>
          <span>/</span>
          <a href="#" className="hover:text-blue-600">GitHub</a>
        </div>
      </div>
      <div>Last updated: May 2026</div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen p-4 md:p-6 flex flex-col gap-4 max-w-[1200px] mx-auto">
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />
      
      <main className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4">
        {/* About & Basic Info */}
        <div id="home" className="md:col-span-3 md:row-span-4 bento-card flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Profile</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Senior Software Engineer with 6+ years of expertise. Specializes in AI training, response ranking, and code correctness for high-stakes LLM pipelines.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <MapPin size={14} className="text-slate-400"/> Wichita, KS
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <Mail size={14} className="text-slate-400"/> amandabearden45@gmail.com
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-100">
            <EducationDetails />
          </div>
        </div>

        {/* Hero / Main Experience */}
        <div className="md:col-span-6 md:row-span-4 bento-card overflow-hidden">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <div className="mt-8 pt-8 border-t border-slate-100">
            <Experience />
          </div>
        </div>

        {/* Right Sidebar: Skills & More */}
        <div className="md:col-span-3 md:row-span-3 bento-card bg-white">
          <Skills />
        </div>

        <div className="md:col-span-3 md:row-span-3 bento-card bg-slate-900 text-white">
          <Contact />
        </div>

        {/* Bottom Feature: Projects */}
        <div id="projects" className="md:col-span-6 md:row-span-2 bento-card">
          <Projects />
        </div>

        {/* Status Card (Preserving "Currently @") */}
        <div className="md:col-span-3 md:row-span-2 bento-card bg-blue-50 border-blue-100 flex flex-col justify-center items-center text-center p-4">
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 border border-blue-200 rounded-full text-[10px] font-bold mb-3">
             <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Open for contracts
           </div>
           <p className="text-xs font-bold text-slate-700">Currently collaborating with Uber AI & Appen</p>
        </div>
      </main>

      <Footer />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
