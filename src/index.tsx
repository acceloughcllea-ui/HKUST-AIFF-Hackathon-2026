import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-pages'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic())

// API endpoint for contact form
app.post('/api/contact', async (c) => {
  const body = await c.req.json()
  console.log('Contact form submission:', body)
  return c.json({ success: true, message: 'Thank you for your message!' })
})

// Main page
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AIFF Hackathon 2026 | HKUST AI Film Festival Hackathon</title>
    <meta name="description" content="AIFF Hackathon 2026 - The 2nd HKUST AI Film Festival Hackathon. A 36-hour AI filmmaking challenge for K12 students in Hong Kong.">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              'orbitron': ['Orbitron', 'sans-serif'],
              'inter': ['Inter', 'sans-serif'],
            },
            colors: {
              'cyber-blue': '#00d4ff',
              'cyber-purple': '#8b5cf6',
              'cyber-pink': '#ec4899',
              'cyber-green': '#10b981',
              'dark-bg': '#0a0a1a',
            },
            animation: {
              'glow': 'glow 2s ease-in-out infinite alternate',
              'float': 'float 6s ease-in-out infinite',
              'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              'gradient': 'gradient 8s ease infinite',
              'countdown': 'countdown 1s ease-in-out infinite',
            }
          }
        }
      }
    </script>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      html {
        scroll-behavior: smooth;
      }
      
      body {
        font-family: 'Inter', sans-serif;
        background: #0a0a1a;
        color: white;
        overflow-x: hidden;
      }
      
      /* Custom Scrollbar */
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #0a0a1a;
      }
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #00d4ff, #8b5cf6);
        border-radius: 4px;
      }
      
      /* Animations */
      @keyframes glow {
        from { text-shadow: 0 0 10px #00d4ff, 0 0 20px #00d4ff, 0 0 30px #00d4ff; }
        to { text-shadow: 0 0 20px #8b5cf6, 0 0 30px #8b5cf6, 0 0 40px #8b5cf6; }
      }
      
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      @keyframes countdown {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-100px); }
        to { opacity: 1; transform: translateX(0); }
      }
      
      @keyframes slideInRight {
        from { opacity: 0; transform: translateX(100px); }
        to { opacity: 1; transform: translateX(0); }
      }
      
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(50px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .animate-slide-left { animation: slideInLeft 0.8s ease-out forwards; }
      .animate-slide-right { animation: slideInRight 0.8s ease-out forwards; }
      .animate-fade-up { animation: fadeInUp 0.8s ease-out forwards; }
      
      /* Gradient Text */
      .gradient-text {
        background: linear-gradient(135deg, #00d4ff, #8b5cf6, #ec4899);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      /* Glowing Border */
      .glow-border {
        position: relative;
      }
      .glow-border::before {
        content: '';
        position: absolute;
        inset: -2px;
        background: linear-gradient(45deg, #00d4ff, #8b5cf6, #ec4899, #00d4ff);
        border-radius: inherit;
        z-index: -1;
        animation: gradient 4s linear infinite;
        background-size: 400% 400%;
      }
      
      /* Card Hover Effects */
      .card-hover {
        transition: all 0.3s ease;
      }
      .card-hover:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0, 212, 255, 0.3);
      }
      
      /* Film Strip Decoration */
      .film-strip {
        background-image: repeating-linear-gradient(
          90deg,
          transparent,
          transparent 20px,
          rgba(255,255,255,0.1) 20px,
          rgba(255,255,255,0.1) 25px
        );
      }
      
      /* Neon Button */
      .neon-btn {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
      }
      .neon-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
        transition: left 0.5s ease;
      }
      .neon-btn:hover::before {
        left: 100%;
      }
      
      /* Timeline */
      .timeline-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
      }
      .timeline-item.visible {
        opacity: 1;
        transform: translateY(0);
      }
      
      /* Particle Background */
      .particles {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
      }
      .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(0, 212, 255, 0.6);
        border-radius: 50%;
        animation: float 8s infinite;
      }
      
      /* Hero Video Background Effect */
      .hero-bg {
        background: radial-gradient(ellipse at center, rgba(0,212,255,0.15) 0%, transparent 70%),
                    radial-gradient(ellipse at 20% 80%, rgba(139,92,246,0.15) 0%, transparent 50%),
                    radial-gradient(ellipse at 80% 20%, rgba(236,72,153,0.1) 0%, transparent 50%);
      }
      
      /* Section backgrounds */
      .section-gradient-1 {
        background: linear-gradient(180deg, #0a0a1a 0%, #0f1629 50%, #0a0a1a 100%);
      }
      .section-gradient-2 {
        background: linear-gradient(180deg, #0a0a1a 0%, #1a0f29 50%, #0a0a1a 100%);
      }
      
      /* Mobile Menu */
      .mobile-menu {
        transform: translateX(100%);
        transition: transform 0.3s ease;
      }
      .mobile-menu.active {
        transform: translateX(0);
      }
      
      /* Countdown digit */
      .countdown-digit {
        background: linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%);
        border: 2px solid #00d4ff;
        box-shadow: 0 0 20px rgba(0, 212, 255, 0.3), inset 0 0 20px rgba(0, 212, 255, 0.1);
      }
    </style>
</head>
<body class="bg-dark-bg">
    <!-- Particles Background -->
    <div class="particles" id="particles"></div>
    
    <!-- Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-lg border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16 md:h-20">
                <!-- Logo -->
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
                        <i class="fas fa-film text-white text-lg"></i>
                    </div>
                    <div>
                        <span class="font-orbitron font-bold text-lg md:text-xl gradient-text">AIFF</span>
                        <span class="text-white/80 text-sm md:text-base ml-1">Hackathon</span>
                    </div>
                </div>
                
                <!-- Desktop Navigation -->
                <div class="hidden md:flex items-center space-x-8">
                    <a href="#about" class="text-white/80 hover:text-cyber-blue transition-colors">About</a>
                    <a href="#timeline" class="text-white/80 hover:text-cyber-blue transition-colors">Timeline</a>
                    <a href="#workshops" class="text-white/80 hover:text-cyber-blue transition-colors">Workshops</a>
                    <a href="#hackathon" class="text-white/80 hover:text-cyber-blue transition-colors">Hackathon</a>
                    <a href="#partners" class="text-white/80 hover:text-cyber-blue transition-colors">Partners</a>
                    <a href="#register" class="neon-btn px-6 py-2 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full font-semibold hover:shadow-lg hover:shadow-cyber-blue/50 transition-all">
                        Register Now
                    </a>
                </div>
                
                <!-- Mobile Menu Button -->
                <button id="mobile-menu-btn" class="md:hidden text-white text-2xl">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="mobile-menu fixed top-0 right-0 w-64 h-full bg-dark-bg/95 backdrop-blur-lg border-l border-white/10 md:hidden">
            <div class="p-6">
                <button id="close-menu" class="absolute top-4 right-4 text-white text-2xl">
                    <i class="fas fa-times"></i>
                </button>
                <div class="mt-12 flex flex-col space-y-6">
                    <a href="#about" class="text-white/80 hover:text-cyber-blue transition-colors">About</a>
                    <a href="#timeline" class="text-white/80 hover:text-cyber-blue transition-colors">Timeline</a>
                    <a href="#workshops" class="text-white/80 hover:text-cyber-blue transition-colors">Workshops</a>
                    <a href="#hackathon" class="text-white/80 hover:text-cyber-blue transition-colors">Hackathon</a>
                    <a href="#partners" class="text-white/80 hover:text-cyber-blue transition-colors">Partners</a>
                    <a href="#register" class="neon-btn px-6 py-3 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full font-semibold text-center">
                        Register Now
                    </a>
                </div>
            </div>
        </div>
    </nav>
    
    <!-- Hero Section -->
    <section id="hero" class="relative min-h-screen flex items-center justify-center hero-bg overflow-hidden">
        <!-- Animated Background Grid -->
        <div class="absolute inset-0 opacity-20">
            <div class="absolute inset-0" style="background-image: linear-gradient(rgba(0,212,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.1) 1px, transparent 1px); background-size: 50px 50px;"></div>
        </div>
        
        <!-- Film Strip Decorations -->
        <div class="absolute top-20 left-0 w-full h-8 film-strip opacity-30 transform -rotate-3"></div>
        <div class="absolute bottom-20 left-0 w-full h-8 film-strip opacity-30 transform rotate-3"></div>
        
        <div class="relative z-10 text-center px-4 py-20 mt-16">
            <!-- Event Badge -->
            <div class="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-up">
                <span class="w-2 h-2 rounded-full bg-cyber-green animate-pulse mr-2"></span>
                <span class="text-sm text-white/80">March 2026 · HKUST Campus</span>
            </div>
            
            <!-- Main Title -->
            <h1 class="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black mb-4 animate-slide-left">
                <span class="gradient-text" style="animation: glow 2s ease-in-out infinite alternate;">AIFF HACKATHON</span>
            </h1>
            <h2 class="font-orbitron text-4xl md:text-6xl lg:text-7xl font-black mb-8 animate-slide-right">
                <span class="text-cyber-blue">2026</span>
            </h2>
            
            <!-- Tagline -->
            <p class="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light animate-fade-up">
                CREATE · COLLABORATE · COMPETE
            </p>
            <p class="text-lg md:text-xl text-white/70 mb-12 max-w-3xl mx-auto animate-fade-up">
                The 2nd HKUST AI Film Festival Hackathon<br>
                <span class="text-cyber-pink">36 Hours</span> · <span class="text-cyber-blue">AI Filmmaking</span> · <span class="text-cyber-purple">Youth Perspective</span>
            </p>
            
            <!-- Countdown Timer -->
            <div class="mb-12 animate-fade-up">
                <p class="text-white/60 mb-4 text-sm uppercase tracking-wider">Countdown to Hackathon</p>
                <div id="countdown" class="flex justify-center gap-4 md:gap-6">
                    <div class="countdown-digit rounded-xl p-4 md:p-6 min-w-[80px] md:min-w-[100px]">
                        <div id="days" class="font-orbitron text-3xl md:text-5xl font-bold text-cyber-blue">00</div>
                        <div class="text-xs md:text-sm text-white/60 mt-1">Days</div>
                    </div>
                    <div class="countdown-digit rounded-xl p-4 md:p-6 min-w-[80px] md:min-w-[100px]">
                        <div id="hours" class="font-orbitron text-3xl md:text-5xl font-bold text-cyber-purple">00</div>
                        <div class="text-xs md:text-sm text-white/60 mt-1">Hours</div>
                    </div>
                    <div class="countdown-digit rounded-xl p-4 md:p-6 min-w-[80px] md:min-w-[100px]">
                        <div id="minutes" class="font-orbitron text-3xl md:text-5xl font-bold text-cyber-pink">00</div>
                        <div class="text-xs md:text-sm text-white/60 mt-1">Minutes</div>
                    </div>
                    <div class="countdown-digit rounded-xl p-4 md:p-6 min-w-[80px] md:min-w-[100px]">
                        <div id="seconds" class="font-orbitron text-3xl md:text-5xl font-bold text-cyber-green">00</div>
                        <div class="text-xs md:text-sm text-white/60 mt-1">Seconds</div>
                    </div>
                </div>
            </div>
            
            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up">
                <a href="#register" class="neon-btn px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyber-blue/50 transition-all transform hover:scale-105">
                    <i class="fas fa-rocket mr-2"></i>Register Now
                </a>
                <a href="#about" class="px-8 py-4 border-2 border-white/30 rounded-full font-bold text-lg hover:bg-white/10 hover:border-cyber-blue transition-all">
                    <i class="fas fa-info-circle mr-2"></i>Learn More
                </a>
            </div>
        </div>
        
        <!-- Scroll Indicator -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <a href="#about" class="text-white/50 hover:text-cyber-blue transition-colors">
                <i class="fas fa-chevron-down text-2xl"></i>
            </a>
        </div>
    </section>
    
    <!-- About Section -->
    <section id="about" class="py-20 md:py-32 section-gradient-1 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-16">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">About The Event</span>
                </h2>
                <p class="text-white/60 text-lg max-w-2xl mx-auto">
                    AI Mirroring Hong Kong: Urban Narratives through Youth Perspective
                </p>
            </div>
            
            <!-- Stats -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                <div class="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 card-hover">
                    <div class="font-orbitron text-4xl md:text-5xl font-bold text-cyber-blue mb-2">36</div>
                    <div class="text-white/60">Hours of Creation</div>
                </div>
                <div class="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 card-hover">
                    <div class="font-orbitron text-4xl md:text-5xl font-bold text-cyber-purple mb-2">300+</div>
                    <div class="text-white/60">Expected Participants</div>
                </div>
                <div class="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 card-hover">
                    <div class="font-orbitron text-4xl md:text-5xl font-bold text-cyber-pink mb-2">3</div>
                    <div class="text-white/60">Professional Workshops</div>
                </div>
                <div class="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 card-hover">
                    <div class="font-orbitron text-4xl md:text-5xl font-bold text-cyber-green mb-2">10</div>
                    <div class="text-white/60">Elite Teams</div>
                </div>
            </div>
            
            <!-- Main Content -->
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div class="space-y-6">
                    <h3 class="text-2xl md:text-3xl font-bold text-white">
                        Tell <span class="text-cyber-blue">Hong Kong Stories</span> with AI
                    </h3>
                    <p class="text-white/70 leading-relaxed">
                        AIFF Hackathon 2026 is a non-profit educational event designed for K12 students in Hong Kong. As part of the HKUST AI Film Festival (AIFF) series, we are committed to enabling students to experience the entire filmmaking process using generative AI tools, cultivating creativity and collaboration skills.
                    </p>
                    <p class="text-white/70 leading-relaxed">
                        This year's theme is <span class="text-cyber-pink font-semibold">"AI Mirroring Hong Kong: Urban Narratives through Youth Perspective"</span>. We hope participants will use their unique youth perspective and AI technology to tell stories that belong to this city.
                    </p>
                    
                    <!-- Features -->
                    <div class="grid grid-cols-2 gap-4 pt-4">
                        <div class="flex items-start space-x-3">
                            <div class="w-10 h-10 rounded-lg bg-cyber-blue/20 flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-graduation-cap text-cyber-blue"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-white">Pro Training</h4>
                                <p class="text-sm text-white/60">3 systematic workshops</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-10 h-10 rounded-lg bg-cyber-purple/20 flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-trophy text-cyber-purple"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-white">Film Festival</h4>
                                <p class="text-sm text-white/60">Winners screened in May</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-10 h-10 rounded-lg bg-cyber-pink/20 flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-users text-cyber-pink"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-white">Expert Mentors</h4>
                                <p class="text-sm text-white/60">Industry pros guidance</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-10 h-10 rounded-lg bg-cyber-green/20 flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-plane text-cyber-green"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold text-white">BJIFF Finals</h4>
                                <p class="text-sm text-white/60">Winners recommended</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Image/Visual -->
                <div class="relative">
                    <div class="glow-border rounded-2xl overflow-hidden">
                        <div class="aspect-video bg-gradient-to-br from-cyber-blue/20 via-cyber-purple/20 to-cyber-pink/20 rounded-2xl flex items-center justify-center relative overflow-hidden">
                            <!-- Decorative Elements -->
                            <div class="absolute inset-0 flex items-center justify-center">
                                <div class="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-cyber-blue/30 animate-spin" style="animation-duration: 20s;"></div>
                                <div class="absolute w-24 h-24 md:w-36 md:h-36 rounded-full border-4 border-cyber-purple/30 animate-spin" style="animation-duration: 15s; animation-direction: reverse;"></div>
                                <div class="absolute w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-cyber-pink/30 animate-spin" style="animation-duration: 10s;"></div>
                            </div>
                            <div class="relative z-10 text-center p-8">
                                <i class="fas fa-video text-6xl md:text-8xl text-white/20 mb-4"></i>
                                <p class="text-white/60 font-orbitron text-lg">AI × FILM × HONG KONG</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Floating Elements -->
                    <div class="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-cyber-blue/20 backdrop-blur-sm border border-cyber-blue/30 flex items-center justify-center animate-float">
                        <i class="fas fa-robot text-cyber-blue text-xl"></i>
                    </div>
                    <div class="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-cyber-purple/20 backdrop-blur-sm border border-cyber-purple/30 flex items-center justify-center animate-float" style="animation-delay: 2s;">
                        <i class="fas fa-film text-cyber-purple text-xl"></i>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Timeline Section -->
    <section id="timeline" class="py-20 md:py-32 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-16">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">Event Timeline</span>
                </h2>
                <p class="text-white/60 text-lg">From workshops to film festival, the complete creative journey</p>
            </div>
            
            <!-- Timeline -->
            <div class="relative">
                <!-- Timeline Line -->
                <div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-pink transform md:-translate-x-1/2"></div>
                
                <!-- Timeline Items -->
                <div class="space-y-12">
                    <!-- Phase 1: Bootcamp -->
                    <div class="timeline-item relative flex flex-col md:flex-row items-start md:items-center">
                        <div class="flex-1 md:text-right md:pr-12 pl-12 md:pl-0">
                            <div class="inline-block px-4 py-1 rounded-full bg-cyber-blue/20 text-cyber-blue text-sm mb-2">Phase 1</div>
                            <h3 class="text-2xl font-bold text-white mb-2">The Bootcamp</h3>
                            <p class="text-white/60 mb-4">Training and team selection through workshop series</p>
                            <div class="space-y-2 text-sm text-white/70">
                                <div class="flex items-center md:justify-end gap-2">
                                    <span>Workshop I: AI Technical Basics</span>
                                    <span class="px-2 py-0.5 rounded bg-white/10">Mar 1</span>
                                </div>
                                <div class="flex items-center md:justify-end gap-2">
                                    <span>Workshop II: Advanced Workflow</span>
                                    <span class="px-2 py-0.5 rounded bg-white/10">Mar 8</span>
                                </div>
                                <div class="flex items-center md:justify-end gap-2">
                                    <span>Workshop III: Creative Storytelling & Selection</span>
                                    <span class="px-2 py-0.5 rounded bg-white/10">Mar 15</span>
                                </div>
                            </div>
                        </div>
                        <div class="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-cyber-blue flex items-center justify-center transform md:-translate-x-1/2 z-10">
                            <i class="fas fa-chalkboard-teacher text-white text-sm"></i>
                        </div>
                        <div class="flex-1 md:pl-12 hidden md:block"></div>
                    </div>
                    
                    <!-- Phase 2: Hackathon -->
                    <div class="timeline-item relative flex flex-col md:flex-row items-start md:items-center">
                        <div class="flex-1 md:pr-12 hidden md:block"></div>
                        <div class="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-cyber-purple flex items-center justify-center transform md:-translate-x-1/2 z-10">
                            <i class="fas fa-code text-white text-sm"></i>
                        </div>
                        <div class="flex-1 md:pl-12 pl-12">
                            <div class="inline-block px-4 py-1 rounded-full bg-cyber-purple/20 text-cyber-purple text-sm mb-2">Phase 2</div>
                            <h3 class="text-2xl font-bold text-white mb-2">The Hackathon</h3>
                            <p class="text-white/60 mb-4">36-hour intensive creation challenge</p>
                            <div class="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div class="flex items-center gap-4 mb-3">
                                    <i class="fas fa-calendar text-cyber-purple"></i>
                                    <span class="text-white">March 28-29, 2026 (Sat-Sun)</span>
                                </div>
                                <div class="flex items-center gap-4 mb-3">
                                    <i class="fas fa-map-marker-alt text-cyber-purple"></i>
                                    <span class="text-white">HKUST Tsang Shiu Tim Art Hall</span>
                                </div>
                                <div class="flex items-center gap-4">
                                    <i class="fas fa-users text-cyber-purple"></i>
                                    <span class="text-white">~10 elite teams competing</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Phase 3: Screening -->
                    <div class="timeline-item relative flex flex-col md:flex-row items-start md:items-center">
                        <div class="flex-1 md:text-right md:pr-12 pl-12 md:pl-0">
                            <div class="inline-block px-4 py-1 rounded-full bg-cyber-pink/20 text-cyber-pink text-sm mb-2">Phase 3</div>
                            <h3 class="text-2xl font-bold text-white mb-2">The Screening</h3>
                            <p class="text-white/60 mb-4">Winning films officially premiered at AIFF Film Festival</p>
                            <div class="space-y-2 text-sm text-white/70">
                                <div class="flex items-center md:justify-end gap-2">
                                    <span>AIFF 2026 Film Festival</span>
                                    <span class="px-2 py-0.5 rounded bg-white/10">May 16-17</span>
                                </div>
                                <div class="flex items-center md:justify-end gap-2">
                                    <span>Award Ceremony · Film Premiere · Audience Q&A</span>
                                </div>
                            </div>
                        </div>
                        <div class="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-cyber-pink flex items-center justify-center transform md:-translate-x-1/2 z-10">
                            <i class="fas fa-award text-white text-sm"></i>
                        </div>
                        <div class="flex-1 md:pl-12 hidden md:block"></div>
                    </div>
                    
                    <!-- Phase 4: Beijing -->
                    <div class="timeline-item relative flex flex-col md:flex-row items-start md:items-center">
                        <div class="flex-1 md:pr-12 hidden md:block"></div>
                        <div class="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-cyber-green flex items-center justify-center transform md:-translate-x-1/2 z-10">
                            <i class="fas fa-star text-white text-sm"></i>
                        </div>
                        <div class="flex-1 md:pl-12 pl-12">
                            <div class="inline-block px-4 py-1 rounded-full bg-cyber-green/20 text-cyber-green text-sm mb-2">Special</div>
                            <h3 class="text-2xl font-bold text-white mb-2">BJIFF Connection</h3>
                            <p class="text-white/60">Winning teams will be recommended for Beijing International Film Festival Hackathon Finals</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Workshops Section -->
    <section id="workshops" class="py-20 md:py-32 section-gradient-2 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-16">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">Professional Workshops</span>
                </h2>
                <p class="text-white/60 text-lg max-w-2xl mx-auto">Three systematic training sessions, from beginner to AI filmmaker</p>
            </div>
            
            <!-- Workshop Cards -->
            <div class="grid md:grid-cols-3 gap-8">
                <!-- Workshop 1 -->
                <div class="card-hover rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden group">
                    <div class="h-2 bg-gradient-to-r from-cyber-blue to-cyan-400"></div>
                    <div class="p-6 md:p-8">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-sm text-cyber-blue font-semibold">Workshop I</span>
                            <span class="px-3 py-1 rounded-full bg-cyber-blue/20 text-cyber-blue text-sm">Mar 1</span>
                        </div>
                        <h3 class="text-xl md:text-2xl font-bold text-white mb-3">AI Technical Basics</h3>
                        <p class="text-white/60 mb-6">Master the fundamentals of core AI models and generation tools</p>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-blue"></i>
                                <span>Introduction to Generative AI Models</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-blue"></i>
                                <span>Image/Video Generation Tools Practice</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-blue"></i>
                                <span>Prompt Engineering Fundamentals</span>
                            </div>
                        </div>
                        
                        <div class="pt-4 border-t border-white/10">
                            <div class="flex items-center gap-2 text-sm text-white/50">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Offline / Hybrid Mode</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Workshop 2 -->
                <div class="card-hover rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden group">
                    <div class="h-2 bg-gradient-to-r from-cyber-purple to-violet-400"></div>
                    <div class="p-6 md:p-8">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-sm text-cyber-purple font-semibold">Workshop II</span>
                            <span class="px-3 py-1 rounded-full bg-cyber-purple/20 text-cyber-purple text-sm">Mar 8</span>
                        </div>
                        <h3 class="text-xl md:text-2xl font-bold text-white mb-3">Advanced Workflow</h3>
                        <p class="text-white/60 mb-6">Learn AIGC creation processes and film production structure</p>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-purple"></i>
                                <span>Building Complete Creative Workflows</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-purple"></i>
                                <span>AI-Assisted Editing & Post-Production</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-purple"></i>
                                <span>Sound Effects & Music Generation</span>
                            </div>
                        </div>
                        
                        <div class="pt-4 border-t border-white/10">
                            <div class="flex items-center gap-2 text-sm text-white/50">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Offline / Hybrid Mode</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Workshop 3 -->
                <div class="card-hover rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden group">
                    <div class="h-2 bg-gradient-to-r from-cyber-pink to-rose-400"></div>
                    <div class="p-6 md:p-8">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-sm text-cyber-pink font-semibold">Workshop III</span>
                            <span class="px-3 py-1 rounded-full bg-cyber-pink/20 text-cyber-pink text-sm">Mar 15</span>
                        </div>
                        <h3 class="text-xl md:text-2xl font-bold text-white mb-3">Creative Storytelling</h3>
                        <p class="text-white/60 mb-6">Story construction, visual design, and team selection</p>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-pink"></i>
                                <span>Story Conception & Narrative Techniques</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-pink"></i>
                                <span>Visual Style Design</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check-circle text-cyber-pink"></i>
                                <span>Team Formation & Selection</span>
                            </div>
                        </div>
                        
                        <div class="pt-4 border-t border-white/10">
                            <div class="flex items-center gap-2 text-sm text-white/50">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Offline / Hybrid Mode</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Mentors Section -->
            <div class="mt-16 text-center">
                <h3 class="text-xl md:text-2xl font-bold text-white mb-8">Mentor Lineup</h3>
                <div class="flex flex-wrap justify-center gap-4 md:gap-8">
                    <div class="px-6 py-3 rounded-full bg-white/5 border border-white/10">
                        <i class="fas fa-briefcase text-cyber-blue mr-2"></i>
                        <span class="text-white/80">Tech Company Executives</span>
                    </div>
                    <div class="px-6 py-3 rounded-full bg-white/5 border border-white/10">
                        <i class="fas fa-lightbulb text-cyber-purple mr-2"></i>
                        <span class="text-white/80">Creative Directors</span>
                    </div>
                    <div class="px-6 py-3 rounded-full bg-white/5 border border-white/10">
                        <i class="fas fa-university text-cyber-pink mr-2"></i>
                        <span class="text-white/80">University Professors</span>
                    </div>
                    <div class="px-6 py-3 rounded-full bg-white/5 border border-white/10">
                        <i class="fas fa-video text-cyber-green mr-2"></i>
                        <span class="text-white/80">AIGC Indie Creators</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Hackathon Section -->
    <section id="hackathon" class="py-20 md:py-32 relative overflow-hidden">
        <!-- Background Decoration -->
        <div class="absolute inset-0 opacity-30">
            <div class="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-cyber-purple/20 blur-3xl"></div>
            <div class="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-cyber-blue/20 blur-3xl"></div>
        </div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <!-- Section Header -->
            <div class="text-center mb-16">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">36-Hour Hackathon</span>
                </h2>
                <p class="text-white/60 text-lg">Limited time, themed challenge, unlimited creativity</p>
            </div>
            
            <!-- Main Info Card -->
            <div class="glow-border rounded-3xl overflow-hidden mb-12">
                <div class="bg-dark-bg/90 backdrop-blur-sm p-8 md:p-12">
                    <div class="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 class="text-2xl md:text-3xl font-bold text-white mb-6">
                                <i class="fas fa-fire text-cyber-pink mr-3"></i>
                                The Challenge
                            </h3>
                            
                            <div class="space-y-6">
                                <div class="flex items-start gap-4">
                                    <div class="w-12 h-12 rounded-xl bg-cyber-blue/20 flex items-center justify-center flex-shrink-0">
                                        <i class="fas fa-clock text-cyber-blue text-xl"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-white text-lg">36 Hours Non-Stop Creation</h4>
                                        <p class="text-white/60">March 28-29, 2026</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start gap-4">
                                    <div class="w-12 h-12 rounded-xl bg-cyber-purple/20 flex items-center justify-center flex-shrink-0">
                                        <i class="fas fa-building text-cyber-purple text-xl"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-white text-lg">HKUST Campus</h4>
                                        <p class="text-white/60">Tsang Shiu Tim Art Hall (G017)</p>
                                    </div>
                                </div>
                                
                                <div class="flex items-start gap-4">
                                    <div class="w-12 h-12 rounded-xl bg-cyber-pink/20 flex items-center justify-center flex-shrink-0">
                                        <i class="fas fa-users text-cyber-pink text-xl"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-semibold text-white text-lg">Elite Team Competition</h4>
                                        <p class="text-white/60">~10 teams selected from workshops</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-2xl md:text-3xl font-bold text-white mb-6">
                                <i class="fas fa-palette text-cyber-blue mr-3"></i>
                                The Theme
                            </h3>
                            
                            <div class="p-6 rounded-2xl bg-gradient-to-br from-cyber-blue/10 via-cyber-purple/10 to-cyber-pink/10 border border-white/10 mb-6">
                                <p class="text-xl md:text-2xl font-bold text-white mb-2">
                                    "AI Mirroring Hong Kong"
                                </p>
                                <p class="text-white/70">Urban Narratives through Youth Perspective</p>
                            </div>
                            
                            <p class="text-white/60 mb-6">
                                Using youth's unique perspective and AI technology to tell stories that belong to Hong Kong. The specific direction will be announced on competition day.
                            </p>
                            
                            <div class="flex flex-wrap gap-3">
                                <span class="px-4 py-2 rounded-full bg-white/10 text-white/70 text-sm">
                                    <i class="fas fa-city mr-2"></i>Urban Culture
                                </span>
                                <span class="px-4 py-2 rounded-full bg-white/10 text-white/70 text-sm">
                                    <i class="fas fa-heart mr-2"></i>Youth Voice
                                </span>
                                <span class="px-4 py-2 rounded-full bg-white/10 text-white/70 text-sm">
                                    <i class="fas fa-robot mr-2"></i>AI Innovation
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Awards & Benefits -->
            <div class="grid md:grid-cols-3 gap-6">
                <div class="card-hover p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-center">
                    <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-trophy text-white text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-bold text-white mb-2">Film Festival Screening</h4>
                    <p class="text-white/60">Winning films will be screened at May's AIFF Film Festival</p>
                </div>
                
                <div class="card-hover p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-center">
                    <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-blue to-cyan-400 flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-medal text-white text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-bold text-white mb-2">Award Ceremony</h4>
                    <p class="text-white/60">On-site awards and networking with industry experts</p>
                </div>
                
                <div class="card-hover p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-center">
                    <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-pink to-rose-400 flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-plane text-white text-2xl"></i>
                    </div>
                    <h4 class="text-xl font-bold text-white mb-2">BJIFF Finals</h4>
                    <p class="text-white/60">Winners recommended for Beijing Film Festival Hackathon Finals</p>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Partners Section -->
    <section id="partners" class="py-20 md:py-32 section-gradient-1 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-16">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">Partners & Sponsors</span>
                </h2>
                <p class="text-white/60 text-lg">Thank you for your generous support</p>
            </div>
            
            <!-- Organizers -->
            <div class="mb-16">
                <h3 class="text-center text-white/50 text-sm uppercase tracking-wider mb-8">Organizers</h3>
                <div class="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                    <div class="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-blue/50 transition-colors">
                        <div class="h-12 flex items-center justify-center">
                            <span class="text-white font-bold text-lg">HKUST</span>
                            <span class="text-white/60 ml-2">Hong Kong University of Science and Technology</span>
                        </div>
                    </div>
                    <div class="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-purple/50 transition-colors">
                        <div class="h-12 flex items-center justify-center">
                            <span class="text-white font-bold text-lg">AMC</span>
                            <span class="text-white/60 ml-2">Division of Arts and Machine Creativity</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Partners -->
            <div class="mb-16">
                <h3 class="text-center text-white/50 text-sm uppercase tracking-wider mb-8">Partners & Sponsors</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-blue/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">Google</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-purple/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">Tapnow</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-pink/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">Kling AI</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-green/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">Tencent</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-blue/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">Zhejiang TV</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyber-purple/50 transition-colors flex items-center justify-center h-20">
                        <span class="text-white/80 font-semibold">BJIFF</span>
                    </div>
                </div>
            </div>
            
            <!-- Support -->
            <div>
                <h3 class="text-center text-white/50 text-sm uppercase tracking-wider mb-8">Platform Support</h3>
                <div class="flex flex-wrap justify-center gap-6">
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center gap-3">
                        <i class="fab fa-discord text-2xl text-indigo-400"></i>
                        <span class="text-white/80">Discord Tech Community</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center gap-3">
                        <i class="fab fa-whatsapp text-2xl text-green-400"></i>
                        <span class="text-white/80">WhatsApp Official Updates</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center gap-3">
                        <i class="fas fa-film text-2xl text-cyber-blue"></i>
                        <span class="text-white/80">FilmFreeway</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Registration Section -->
    <section id="register" class="py-20 md:py-32 relative overflow-hidden">
        <!-- Background -->
        <div class="absolute inset-0">
            <div class="absolute inset-0 bg-gradient-to-br from-cyber-blue/10 via-cyber-purple/10 to-cyber-pink/10"></div>
        </div>
        
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <!-- Section Header -->
            <div class="text-center mb-12">
                <h2 class="font-orbitron text-3xl md:text-5xl font-bold mb-4">
                    <span class="gradient-text">Register Now</span>
                </h2>
                <p class="text-white/60 text-lg">Join us and start your AI filmmaking journey</p>
            </div>
            
            <!-- Registration Card -->
            <div class="glow-border rounded-3xl overflow-hidden">
                <div class="bg-dark-bg/90 backdrop-blur-sm p-8 md:p-12">
                    <!-- Eligibility -->
                    <div class="mb-10">
                        <h3 class="text-xl font-bold text-white mb-4">
                            <i class="fas fa-user-check text-cyber-blue mr-2"></i>
                            Eligibility
                        </h3>
                        <div class="grid md:grid-cols-2 gap-4">
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check text-cyber-green"></i>
                                <span>K12 students enrolled in Hong Kong</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check text-cyber-green"></i>
                                <span>Interested in AI and filmmaking</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check text-cyber-green"></i>
                                <span>Available for all three workshops</span>
                            </div>
                            <div class="flex items-center gap-3 text-white/70">
                                <i class="fas fa-check text-cyber-green"></i>
                                <span>Bring your own laptop to compete</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Registration Steps -->
                    <div class="mb-10">
                        <h3 class="text-xl font-bold text-white mb-4">
                            <i class="fas fa-list-ol text-cyber-purple mr-2"></i>
                            Registration Process
                        </h3>
                        <div class="grid md:grid-cols-3 gap-6">
                            <div class="text-center">
                                <div class="w-12 h-12 rounded-full bg-cyber-blue/20 flex items-center justify-center mx-auto mb-3">
                                    <span class="font-orbitron font-bold text-cyber-blue">1</span>
                                </div>
                                <h4 class="font-semibold text-white mb-1">Workshop Sign-up</h4>
                                <p class="text-sm text-white/60">Register for workshops via Luma</p>
                            </div>
                            <div class="text-center">
                                <div class="w-12 h-12 rounded-full bg-cyber-purple/20 flex items-center justify-center mx-auto mb-3">
                                    <span class="font-orbitron font-bold text-cyber-purple">2</span>
                                </div>
                                <h4 class="font-semibold text-white mb-1">Complete Training</h4>
                                <p class="text-sm text-white/60">Attend all three workshop sessions</p>
                            </div>
                            <div class="text-center">
                                <div class="w-12 h-12 rounded-full bg-cyber-pink/20 flex items-center justify-center mx-auto mb-3">
                                    <span class="font-orbitron font-bold text-cyber-pink">3</span>
                                </div>
                                <h4 class="font-semibold text-white mb-1">Team Selection</h4>
                                <p class="text-sm text-white/60">Top participants form teams for main event</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- CTA Buttons -->
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://lu.ma/kvbofeuq" target="_blank" class="neon-btn px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full font-bold text-lg text-center hover:shadow-lg hover:shadow-cyber-blue/50 transition-all transform hover:scale-105">
                            <i class="fas fa-external-link-alt mr-2"></i>
                            Register on Luma
                        </a>
                        <a href="mailto:hackathon@aiff.hkust.edu.hk" class="px-8 py-4 border-2 border-white/30 rounded-full font-bold text-lg text-center hover:bg-white/10 hover:border-cyber-blue transition-all">
                            <i class="fas fa-envelope mr-2"></i>
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
            
            <!-- FAQ Quick Links -->
            <div class="mt-12 text-center">
                <p class="text-white/60 mb-4">Got questions?</p>
                <div class="flex flex-wrap justify-center gap-4">
                    <a href="#" class="text-cyber-blue hover:text-cyber-purple transition-colors">
                        <i class="fab fa-discord mr-2"></i>Join Discord Community
                    </a>
                    <span class="text-white/30">|</span>
                    <a href="#" class="text-cyber-blue hover:text-cyber-purple transition-colors">
                        <i class="fab fa-whatsapp mr-2"></i>WhatsApp Support
                    </a>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Footer -->
    <footer class="py-12 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-4 gap-8 mb-12">
                <!-- Brand -->
                <div class="md:col-span-2">
                    <div class="flex items-center space-x-3 mb-4">
                        <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
                            <i class="fas fa-film text-white text-lg"></i>
                        </div>
                        <div>
                            <span class="font-orbitron font-bold text-xl gradient-text">AIFF Hackathon 2026</span>
                        </div>
                    </div>
                    <p class="text-white/60 mb-4 max-w-md">
                        HKUST AI Film Festival Hackathon - A 36-hour AI filmmaking challenge designed for K12 students in Hong Kong.
                    </p>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyber-blue/20 transition-colors">
                            <i class="fab fa-instagram text-white/70"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyber-blue/20 transition-colors">
                            <i class="fab fa-youtube text-white/70"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyber-blue/20 transition-colors">
                            <i class="fab fa-discord text-white/70"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cyber-blue/20 transition-colors">
                            <i class="fab fa-linkedin text-white/70"></i>
                        </a>
                    </div>
                </div>
                
                <!-- Quick Links -->
                <div>
                    <h4 class="font-semibold text-white mb-4">Quick Links</h4>
                    <ul class="space-y-2">
                        <li><a href="#about" class="text-white/60 hover:text-cyber-blue transition-colors">About</a></li>
                        <li><a href="#timeline" class="text-white/60 hover:text-cyber-blue transition-colors">Timeline</a></li>
                        <li><a href="#workshops" class="text-white/60 hover:text-cyber-blue transition-colors">Workshops</a></li>
                        <li><a href="#hackathon" class="text-white/60 hover:text-cyber-blue transition-colors">Hackathon</a></li>
                        <li><a href="#register" class="text-white/60 hover:text-cyber-blue transition-colors">Register</a></li>
                    </ul>
                </div>
                
                <!-- Contact -->
                <div>
                    <h4 class="font-semibold text-white mb-4">Contact</h4>
                    <ul class="space-y-2">
                        <li class="text-white/60">
                            <i class="fas fa-envelope mr-2 text-cyber-blue"></i>
                            hackathon@aiff.hkust.edu.hk
                        </li>
                        <li class="text-white/60">
                            <i class="fas fa-map-marker-alt mr-2 text-cyber-blue"></i>
                            HKUST, Clear Water Bay, Hong Kong
                        </li>
                    </ul>
                </div>
            </div>
            
            <!-- Copyright -->
            <div class="pt-8 border-t border-white/10 text-center">
                <p class="text-white/40 text-sm">
                    © 2026 AIFF Hackathon. All rights reserved. Powered by HKUST AMC.
                </p>
            </div>
        </div>
    </footer>
    
    <!-- JavaScript -->
    <script>
        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const closeMenuBtn = document.getElementById('close-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
        
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
        
        // Close mobile menu when clicking on a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
        
        // Countdown Timer
        function updateCountdown() {
            const targetDate = new Date('2026-03-28T09:00:00+08:00');
            const now = new Date();
            const diff = targetDate - now;
            
            if (diff > 0) {
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);
                
                document.getElementById('days').textContent = String(days).padStart(2, '0');
                document.getElementById('hours').textContent = String(hours).padStart(2, '0');
                document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
                document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
            }
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
        
        // Particles
        function createParticles() {
            const container = document.getElementById('particles');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 8 + 's';
                particle.style.animationDuration = (8 + Math.random() * 4) + 's';
                particle.style.opacity = 0.2 + Math.random() * 0.4;
                particle.style.width = (2 + Math.random() * 4) + 'px';
                particle.style.height = particle.style.width;
                container.appendChild(particle);
            }
        }
        
        createParticles();
        
        // Timeline Animation
        function handleTimelineAnimation() {
            const items = document.querySelectorAll('.timeline-item');
            
            items.forEach((item, index) => {
                const rect = item.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight * 0.8;
                
                if (isVisible) {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                }
            });
        }
        
        window.addEventListener('scroll', handleTimelineAnimation);
        handleTimelineAnimation();
        
        // Smooth Scroll for Navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Navbar Background on Scroll
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(10, 10, 26, 0.95)';
            } else {
                nav.style.background = 'rgba(10, 10, 26, 0.8)';
            }
        });
    </script>
</body>
</html>
  `)
})

export default app
