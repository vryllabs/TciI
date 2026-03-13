import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { 
  Cloud, 
  Code, 
  BarChart3, 
  ShieldCheck, 
  ArrowRight, 
  Globe,
  Activity,
  Menu,
  X,
  ChevronRight,
  Database,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Cinematic Video Background (Streamable Integration) ---
const VideoBackground = () => {
  return (
    <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
      <div className="absolute inset-0 w-full h-full scale-[1.1] origin-center">
        <iframe 
          src="https://streamable.com/e/o51m59?autoplay=1&muted=1&loop=1&controls=0&hd=1" 
          frameBorder="0" 
          width="100%" 
          height="100%" 
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; xr-spatial-tracking; web-share" 
          webkitallowfullscreen="true"
          mozallowfullscreen="true"
          allowFullScreen
          title="Sovereign Background"
          loading="eager"
          scrolling="no"
          className="w-full h-full pointer-events-none"
          style={{ 
            width: '100%',
            height: '100%',
            border: 'none',
            filter: 'contrast(1.2) brightness(0.6) saturate(1.4) hue-rotate(10deg)',
            opacity: 0.5
          }}
        />
      </div>
      {/* Gradient Vignette to blend video into the Obsidian background */}
      <div className="absolute inset-0 bg-gradient-to-b from-prestige-obsidian via-transparent to-prestige-obsidian opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-prestige-obsidian via-transparent to-prestige-obsidian opacity-70" />
      <div className="absolute inset-0 bg-prestige-obsidian/40 backdrop-blur-[1px]" />
    </div>
  );
};

// --- Sovereign Core Visualization (High-End Glass Hologram) ---
const SovereignCore = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId: number;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      
      renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        powerPreference: 'high-performance'
      });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      containerRef.current.appendChild(renderer.domElement);

      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      // 1. Particle Cloud
      const particleCount = 5000;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const originalPositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        const r = 14;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
        originalPositions[i * 3] = x;
        originalPositions[i * 3 + 1] = y;
        originalPositions[i * 3 + 2] = z;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        size: 0.06,
        color: 0x48CAE4, // Cyan from logo
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
      });
      const particles = new THREE.Points(geometry, material);
      coreGroup.add(particles);

      // 2. Glass Shell
      const shellGeom = new THREE.SphereGeometry(16, 64, 64);
      const shellMat = new THREE.MeshPhongMaterial({
        color: 0x48CAE4,
        transparent: true,
        opacity: 0.08,
        shininess: 120,
        specular: 0xffffff,
        wireframe: false
      });
      const shell = new THREE.Mesh(shellGeom, shellMat);
      coreGroup.add(shell);

      // 3. Dynamic Data Streams (Arcs)
      const arcs: THREE.Line[] = [];
      const arcCount = 12;
      for (let i = 0; i < arcCount; i++) {
        const curve = new THREE.EllipseCurve(0, 0, 16.2, 16.2, 0, 2 * Math.PI, false, 0);
        const points = curve.getPoints(100);
        const arcGeom = new THREE.BufferGeometry().setFromPoints(points);
        const arcMat = new THREE.LineBasicMaterial({ 
          color: i % 3 === 0 ? 0xC2927E : 0x48CAE4, // Mix of Copper and Cyan
          transparent: true, 
          opacity: 0.2 
        });
        const arc = new THREE.Line(arcGeom, arcMat);
        arc.rotation.x = Math.random() * Math.PI;
        arc.rotation.y = Math.random() * Math.PI;
        coreGroup.add(arc);
        arcs.push(arc);
      }

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(ambientLight);
      const pointLight = new THREE.PointLight(0x48CAE4, 1.5);
      pointLight.position.set(20, 20, 20);
      scene.add(pointLight);

      camera.position.z = 45;

      const animate = (time: number) => {
        frameId = requestAnimationFrame(animate);
        
        // Parallax
        const targetRotationX = mousePos.current.y * 0.15;
        const targetRotationY = mousePos.current.x * 0.15;
        coreGroup.rotation.x += (targetRotationX - coreGroup.rotation.x) * 0.05;
        coreGroup.rotation.y += (targetRotationY - coreGroup.rotation.y) * 0.05;

        // Particle Noise
        const posAttr = geometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
          const ix = i * 3;
          const noise = Math.sin(originalPositions[ix] * 0.1 + time * 0.0005) * 1.2;
          posAttr.array[ix] = originalPositions[ix] + noise;
          posAttr.array[ix+1] = originalPositions[ix+1] + noise;
          posAttr.array[ix+2] = originalPositions[ix+2] + noise;
        }
        posAttr.needsUpdate = true;

        // Arc Pulse
        arcs.forEach((arc, i) => {
          arc.rotation.z += 0.001 * (i + 1);
          (arc.material as THREE.LineBasicMaterial).opacity = 0.1 + Math.sin(time * 0.001 + i) * 0.05;
        });

        coreGroup.rotation.y += 0.0005;
        
        if (renderer) renderer.render(scene, camera);
      };

      const handleResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      const handleMouseMove = (e: MouseEvent) => {
        mousePos.current = {
          x: (e.clientX / window.innerWidth) * 2 - 1,
          y: -(e.clientY / window.innerHeight) * 2 + 1
        };
      };

      window.addEventListener('resize', handleResize);
      window.addEventListener('mousemove', handleMouseMove);
      animate(0);

      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(frameId);
        geometry.dispose();
        material.dispose();
        shellGeom.dispose();
        shellMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (containerRef.current && renderer.domElement && containerRef.current.contains(renderer.domElement)) {
            containerRef.current.removeChild(renderer.domElement);
          }
        }
      };
    } catch (e) {
      console.error("WebGL Initialization Failed:", e);
      setError("WebGL context could not be initialized.");
    }
  }, []);

  if (error) return null;

  return <div ref={containerRef} className="absolute inset-0 z-[2] opacity-60 pointer-events-none" />;
};

// --- Main Application Component ---
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative bg-prestige-obsidian selection:bg-prestige-gold/30">
      <div className="grain-overlay" />
      <div className="scanline-overlay" />
      
      {/* Navigation Overlay */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-prestige-obsidian/95 backdrop-blur-xl py-4 border-b border-white/5' : 'py-10'}`}>
        <div className="max-w-[1700px] mx-auto px-8 lg:px-16 flex justify-between items-center">
          <div className="flex items-center gap-16">
            <div className="flex flex-col group cursor-pointer">
              <span className="font-serif text-2xl tracking-tight text-white group-hover:text-prestige-gold transition-colors duration-500">
                TCI <span className="font-light italic">Innovations</span>
              </span>
              <span className="micro-label opacity-60">Group Holding</span>
            </div>
            
            <div className="hidden xl:flex gap-10">
              {['Infrastructure', 'Ecosystems', 'Intelligence', 'Sovereignty'].map((item) => (
                <a key={item} href="#" className="text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-prestige-gold transition-all duration-500 relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-prestige-gold transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col items-end border-r border-white/10 pr-8">
              <span className="micro-label">Global Status</span>
              <span className="text-[10px] text-prestige-cyan/80 flex items-center gap-2 font-mono">
                <span className="w-1 h-1 bg-prestige-cyan rounded-full animate-pulse shadow-[0_0_8px_rgba(72,202,228,0.6)]" />
                SOVEREIGN_ACTIVE
              </span>
            </div>
            <button className="hidden lg:block px-8 py-2.5 border border-prestige-gold/40 text-prestige-gold text-[10px] uppercase tracking-[0.2em] hover:bg-prestige-gold hover:text-black transition-all duration-700">
              Executive Portal
            </button>
            <button className="xl:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 bg-transparent">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center px-8 lg:px-16 overflow-hidden relative bg-transparent">
          <VideoBackground />
          <SovereignCore />
          <div className="max-w-[1700px] mx-auto w-full relative z-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="flex flex-col items-center text-center gap-12"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="flex flex-col items-center gap-6"
              >
                <span className="micro-label text-prestige-gold tracking-[0.6em] opacity-80">Architecting the Sovereign Future</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-prestige-gold/40 to-transparent" />
              </motion.div>
              
              <div className="overflow-hidden">
                <motion.h1 
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.8, delay: 0.8, ease: [0.19, 1, 0.22, 1] }}
                  className="text-5xl md:text-7xl xl:text-8xl leading-[1.05] font-serif font-light max-w-6xl"
                >
                  THE FOUNDATIONAL <br />
                  <span className="italic gold-gradient-text">ARCHITECTURE</span>
                </motion.h1>
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.4 }}
                className="text-lg md:text-xl text-slate-400 max-w-2xl font-light leading-relaxed opacity-60"
              >
                TCI Innovations Group is the definitive parent enterprise for sovereign technology infrastructure. We engineer the high-end digital foundations that power institutional growth.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.8 }}
                className="flex flex-wrap justify-center gap-10 mt-6"
              >
                <button className="group relative px-16 py-5 bg-prestige-gold text-black text-[11px] font-semibold uppercase tracking-[0.4em] overflow-hidden transition-all duration-700">
                  <span className="relative z-10">Executive Consultation</span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                </button>
                <button className="px-16 py-5 border border-white/10 text-white text-[11px] font-semibold uppercase tracking-[0.4em] hover:border-prestige-gold transition-all duration-700">
                  Explore Ecosystem
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Brand Ecosystem Section */}
        <section className="py-40 px-8 lg:px-16 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-[1700px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16 mb-32">
              <div className="lg:col-span-4">
                <span className="micro-label text-prestige-gold mb-6 block">The Ecosystem</span>
                <h2 className="text-5xl md:text-6xl italic leading-tight">Our Sovereign <br />Foundations</h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 flex items-end">
                <p className="text-lg text-slate-500 font-light leading-relaxed">
                  As a parent enterprise, we oversee a curated portfolio of technology brands, each a leader in its respective domain. Together, they form a unified ecosystem of sovereign innovation.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/5 border border-white/5">
              {[
                { 
                  title: 'TCI Secure Cloud', 
                  desc: 'Zero-emissions infrastructure for the global enterprise, ensuring carbon-neutral data sovereignty.',
                  icon: Cloud,
                  tag: 'ECOSYSTEM',
                  link: 'Explore Cloud'
                },
                { 
                  title: 'Bespoke Software', 
                  desc: 'Custom-engineered digital solutions for complex institutional challenges and high-stakes operations.',
                  icon: Code,
                  tag: 'DEVELOPMENT',
                  link: 'View Frameworks'
                },
                { 
                  title: 'Live Intelligence', 
                  desc: 'Real-time data streams and predictive analytics for sovereign stakeholders and decision makers.',
                  icon: BarChart3,
                  tag: 'ANALYTICS',
                  link: 'Access Intel'
                },
                { 
                  title: 'Elite Security', 
                  desc: 'Advanced defense frameworks and proactive threat mitigation for critical digital assets.',
                  icon: ShieldCheck,
                  tag: 'PROTECTION',
                  link: 'Review Protocols'
                }
              ].map((brand, i) => (
                <motion.div 
                  key={brand.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-prestige-obsidian p-16 flex flex-col gap-10 group hover:bg-prestige-slate/20 transition-all duration-700"
                >
                  <div className="flex justify-between items-start">
                    <span className="micro-label text-white/20 group-hover:text-prestige-gold transition-colors">0{i+1} // {brand.tag}</span>
                    <brand.icon className="w-8 h-8 text-prestige-gold/30 group-hover:text-prestige-gold transition-all duration-700" />
                  </div>
                  
                  <div className="flex flex-col gap-6">
                    <h3 className="text-3xl font-serif italic">{brand.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-light">{brand.desc}</p>
                  </div>

                  <div className="mt-auto pt-10 border-t border-white/5">
                    <button className="text-[10px] uppercase tracking-[0.3em] text-prestige-gold flex items-center gap-3 group-hover:gap-6 transition-all duration-500">
                      {brand.link} <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Impact / Vision */}
        <section className="py-40 px-8 lg:px-16">
          <div className="max-w-[1700px] mx-auto grid lg:grid-cols-2 gap-32 items-center">
            <div className="relative">
              <div className="aspect-[16/9] bg-prestige-slate/30 border border-white/5 flex items-center justify-center group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-prestige-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <Globe className="w-32 h-32 text-prestige-gold/10 group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="absolute -bottom-10 -right-10 prestige-panel p-10 hidden md:block">
                <span className="micro-label">Headquarters</span>
                <h4 className="text-xl mt-2 italic">Providentials, TCI</h4>
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <span className="micro-label text-prestige-gold">Our Vision</span>
              <h2 className="text-5xl md:text-6xl italic leading-tight">Sovereignty Through <br />Infrastructure</h2>
              <p className="text-xl text-slate-400 font-light leading-relaxed">
                We believe that true digital sovereignty is built from the ground up. By owning the foundational infrastructure, we empower our brands and partners to innovate without compromise.
              </p>
              <div className="grid grid-cols-2 gap-12 mt-4">
                <div>
                  <h5 className="text-3xl text-white font-serif italic mb-2">100%</h5>
                  <span className="micro-label">Sustainable Energy</span>
                </div>
                <div>
                  <h5 className="text-3xl text-white font-serif italic mb-2">Elite</h5>
                  <span className="micro-label">Security Standards</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-32 px-8 lg:px-16 border-t border-white/5">
          <div className="max-w-[1700px] mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-20">
            <div className="lg:col-span-2 flex flex-col gap-10">
              <div className="flex flex-col">
                <span className="font-serif text-3xl tracking-tight text-white">TCI <span className="font-light italic">Innovations</span></span>
                <span className="micro-label opacity-60">Group Holding Enterprise</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed max-w-sm font-light">
                The foundational architecture for global innovation. Architecting the sovereign digital future through elite infrastructure and sustainable ecosystems.
              </p>
              <div className="flex gap-6">
                {['LinkedIn', 'Twitter', 'Intelligence Feed'].map(social => (
                  <a key={social} href="#" className="micro-label hover:text-prestige-gold transition-colors">{social}</a>
                ))}
              </div>
            </div>

            {[
              { title: 'Ecosystem', links: ['Secure Cloud', 'Bespoke Dev', 'Intelligence', 'Security'] },
              { title: 'Enterprise', links: ['Group Holding', 'Governance', 'Stakeholders', 'Careers'] },
              { title: 'Compliance', links: ['Privacy Policy', 'Terms of Service', 'Sovereignty', 'Legal'] }
            ].map(col => (
              <div key={col.title} className="flex flex-col gap-8">
                <span className="micro-label text-prestige-gold">{col.title}</span>
                <div className="flex flex-col gap-4">
                  {col.links.map(link => (
                    <a key={link} href="#" className="text-sm text-slate-500 hover:text-white transition-colors font-light">{link}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-[1700px] mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <span className="micro-label opacity-40">© 2026 TCI Innovations Group Holding. All Rights Reserved.</span>
            <div className="flex gap-12">
              <div className="flex flex-col items-end">
                <span className="micro-label opacity-30">Location</span>
                <span className="micro-label">Providentials, Turks & Caicos</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="micro-label opacity-30">Protocol</span>
                <span className="micro-label">V4.2.0_SOVEREIGN</span>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-prestige-obsidian p-12 flex flex-col justify-center gap-12"
          >
            <button className="absolute top-12 right-12 text-white" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            {['Infrastructure', 'Ecosystems', 'Intelligence', 'Sovereignty'].map((item) => (
              <a key={item} href="#" className="text-5xl font-serif italic text-white hover:text-prestige-gold transition-colors" onClick={() => setIsMenuOpen(false)}>
                {item}
              </a>
            ))}
            <div className="mt-12 pt-12 border-t border-white/10">
              <button className="w-full py-5 bg-prestige-gold text-black text-[12px] font-bold uppercase tracking-widest">
                Executive Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
