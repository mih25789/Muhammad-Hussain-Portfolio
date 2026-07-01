import React, { useState, useMemo } from 'react';
import { 
  Plane, 
  Calendar, 
  DollarSign, 
  Users, 
  Award, 
  ShieldCheck, 
  Layers, 
  Globe, 
  MapPin, 
  Sliders, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  CheckCircle2, 
  Calculator, 
  TrendingUp, 
  Clock, 
  Briefcase, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Search,
  Check,
  AlertCircle,
  Printer
} from 'lucide-react';

// --- DATA STRUCTURES & VARIABLES ---

interface TimelineItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  category: string;
  highlights: string[];
  description: string;
}

interface CompetencyItem {
  title: string;
  strong: string;
  desc: string;
}

interface USAPlacement {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
}

interface TerritoryItem {
  id: string;
  name: string;
  code: string;
  role: string;
  details: string;
  x: string; // Tailwind left %
  y: string; // Tailwind top %
  achievements: string[];
  placements?: USAPlacement[];
}

export default function App() {
  // Navigation State
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'presentation' | 'resume'>('presentation');

  const handlePrint = () => {
    setViewMode('resume');
    setTimeout(() => {
      window.print();
    }, 150);
  };
  
  // Interactive Timeline State
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>('unifi');
  
  // Interactive Map State
  const [selectedTerritoryId, setSelectedTerritoryId] = useState<string>('usa');
  const [selectedUSAPlacement, setSelectedUSAPlacement] = useState<number>(0);
  const [selectedUSAPlacementIndex, setSelectedUSAPlacementIndex] = useState<number>(0);
  
  // Interactive Simulator State
  const [stationBudget, setStationBudget] = useState<number>(20000000); // Default $20M
  const [efficiencySavings, setEfficiencySavings] = useState<number>(15); // Default 15%
  const [vendorNegotiation, setVendorNegotiation] = useState<number>(1200000); // Default $1.2M
  
  // Systems Tab State
  const [systemTab, setSystemTab] = useState<'dcs' | 'ops' | 'baggage' | 'admin'>('dcs');

  // Timeline Data
  const timelineData: TimelineItem[] = [
    {
      id: 'unifi',
      role: 'Station Manager / General Manager (Contract Assignment)',
      company: 'Unifi Aviation Services',
      location: 'Atlanta Hartsfield-Jackson (ATL), GA',
      period: 'Jun 2025 - May 2026',
      category: 'unifi',
      description: 'Oversee day-to-day customer service operations for 350+ staff across multiple airline accounts at the world’s busiest hub, accountable for safety, on-time performance, labor cost, and service quality.',
      highlights: [
        'Direct operational command for a team of 350+ ground services staff at the world’s busiest hub.',
        'Monitor and measure on-time performance; set daily KPI targets, adjust staffing, and conduct real-time performance reviews.',
        'Develop employees by recruiting, training, and coaching supervisors/agents; implement safety standards reducing repeat complaints.',
        'Lead irregular-operations response in coordination with airport stakeholders and airline leadership to minimize delays.'
      ]
    },
    {
      id: 'vanderlande',
      role: 'Operations Leader / Manager – ICS & Automated Sortation Systems',
      company: 'Vanderlande Industries',
      location: 'Orlando International Airport (MCO), FL',
      period: 'Jan 2023 - May 2025',
      category: 'unifi',
      description: 'Direct 24/7 operations and lead 150+ staff for integrated conventional and ICS automated baggage sortation systems supporting multiple airlines; maintain 99.5%+ baggage SLA performance at peak volumes of 25,000+ bags per day.',
      highlights: [
        'Supervised and optimized staffing for 150+ automated sortation systems and operations personnel.',
        'Optimize asset utilization and system throughput to maximize revenue and control expenses.',
        'Cut system delay risk by leading control room response to alarms/congestion, reducing average disruption by 20%+.'
      ]
    },
    {
      id: 'menzies',
      role: 'Hub Operations Controller / Station Auditor & Compliance Leader',
      company: 'John Menzies Aviation',
      location: 'Orlando International Airport (MCO), FL',
      period: 'Oct 2019 - Jan 2023',
      category: 'unifi',
      description: 'Direct day-to-day performance and lead 500+ employees from the operations control center for 70–80 daily turns; manage routings, aircraft parking, and resource allocation to keep the station operating within capacity and schedule constraints.',
      highlights: [
        'Directly led 500+ ground handling and hub operations employees at Orlando Hub.',
        'Rebuilt station compliance program after failed audits, resulting in FAA audit pass within 5 months.',
        'Communicate procedural changes to supervisors and employees and ensure compliance; prepare audit reports.',
        'Plan aircraft routing and tail swaps by coordinating with Engineering and NCC; control daily TRAMC delays, achieving a 26% recovery rate through operational planning adjustments for Frontier Airlines at MCO.'
      ]
    },
    {
      id: 'maa',
      role: 'Business Operations Manager | Multi-Site Safety & Compliance',
      company: 'MAA Business Group',
      location: 'Fort Lauderdale, FL',
      period: 'Dec 2015 - Oct 2019',
      category: 'maa',
      description: 'Owned full P&L and safety programs for a diverse business portfolio including food chain retail, grocery, hardware/software, produce, and courier operations across multiple sites.',
      highlights: [
        'Owned full P&L and safety programs for diverse business portfolio including food chain retail, grocery, hardware/software, produce, and courier operations across multiple sites.',
        'Developed site-specific safety programs aligned with OSHA standards for construction build-outs, retail operations, and warehouse/logistics functions. Adapted protocols to address site-specific risks.',
        'Managed third-party consultants for safety inspections and program development. Integrated consultant insights into enterprise standards and continuous improvement.',
        'Led training, onboarding, and investigations for all locations, ensuring regulatory compliance and reducing risk across business units.'
      ]
    },
    {
      id: 'ek-lead',
      role: 'Station Leadership – Hub / International Placements (8 Sequential Roles)',
      company: 'Emirates Group',
      location: 'Dubai International Airport (DXB), UAE',
      period: 'May 1998 - Nov 2015',
      category: 'emirates',
      description: 'Sustain strong on-time performance and premium service standards in a complex 24/7 hub handling 1,200–1,300 daily flights for Emirates and 100+ airlines by directing check-in, gates, baggage, ramp, cargo, and premium services.',
      highlights: [
        'Build a high-performing, service-focused culture by leading 1500+ team members through supervisory layers; coach leaders and frontline staff to embed safety, security, and service excellence.',
        'Maintain full compliance with evolving security and regulatory requirements by working closely with airport authorities and enforcing security protocols.',
        'Advanced sequentially through 8 key placements (Senior leadership DXB HUB, Department Controller, Weight and Balance Officer, Safety and Compliance Officer (Auditor), HUB Operation Officer (Auto baggage sortation system), Airport Operations Supervisor above/below wings, Operations Supervisor (Ramp/Baggage), and Ground operations team leader) under GCAA regulatory standards.',
        'Directed Terminal 3 hub logistics covering 1,200+ daily international flights (including 500+ daily Emirates flights utilizing the world\'s largest aircraft with 500+ passenger capacity) under GCAA regulatory standards, cutting ramp injuries by 30% through safety campaigns.'
      ]
    },
    {
      id: 'zrh',
      role: 'Station Operations Manager & Compliance Auditor',
      company: 'Aviation Ground Services (ZRH)',
      location: 'Zurich Airport (ZRH), Switzerland',
      period: 'Jun 2009 - Apr 2012',
      category: 'zrh',
      description: 'Directed station ground handling operations, compliance audits, and passenger service delivery at Zurich Airport (ZRH). Ensured seamless partner carrier integration and strict adherence to European aviation safety standards (EASA).',
      highlights: [
        'Managed station-level operations and service quality audits at Zurich (ZRH) for multiple premium carrier accounts under EASA regulations.',
        'Overhauled local safety management systems (SMS), consistently achieving outstanding safety ratings across consecutive regulatory inspections.',
        'Coordinated with airport authorities, Swiss federal agencies, and slot coordinators to ensure 99.2% on-time departure performance.',
        'Led a cross-functional team of 120+ passenger and ramp service agents, driving a culture of high service and safety excellence.'
      ]
    },
    {
      id: 'pia',
      role: 'Foreign Airline Handling Leader (26 International Airlines)',
      company: 'Pakistan International Airlines (PIA)',
      location: 'Jinnah International Airport (KHI), Karachi, Pakistan',
      period: 'Sep 1992 - May 1998',
      category: 'pia',
      description: 'Foundational entry into commercial aviation. Managed commercial ground handling for 26 international airline customers; oversaw 350+ staff across baggage, ramp, and passenger services handling 40–50 daily turns.',
      highlights: [
        'Regain the Aeroflot contract for PIA after its loss to a third-party handler and secure two additional airlines from competitors, increasing third-party handling revenue by approximately 20% within 12 months.',
        'Capture Xing Xiang Airlines (China) charter business and convert it into an annual Hajj season contract, adding a recurring revenue stream.',
        'Implement staffing plans and turnaround controls, improving on-time departure performance 8–10% and reducing ground delay minutes 15%.',
        'Chair daily performance reviews with airline customers and station leadership; drive corrective actions that cut repeat service issues 25% and improve satisfaction scores.'
      ]
    }
  ];

  // Core Competencies Data
  const plCompetencies: CompetencyItem[] = [
    {
      title: "Financial Oversight / P&L",
      strong: "Multi-Station Budgeting:",
      desc: "Managed complex multi-station operational P&L budgets up to $20M with a focused 15% YoY operating cost optimization."
    },
    {
      title: "Strategic Sourcing & Vendor Audits",
      strong: "Contract Optimization:",
      desc: "Audited and renegotiated local vendor, supplier, and third-party ground handler contracts, saving $1.2M in annual ground expenses."
    },
    {
      title: "KPI & Safety Performance",
      strong: "Service Level Standards:",
      desc: "Consistently delivered 98.7% On-Time Performance (OTP) while ensuring absolute adherence to safety and operational excellence."
    },
    {
      title: "Operational Audits & Revenue",
      strong: "Yield Management:",
      desc: "Conducted rigorous internal compliance and quality assurance audits, boosting station compliance scores and cargo load factors."
    },
    {
      title: "Regulatory Compliance & Security",
      strong: "Audit Excellence:",
      desc: "Maintained exceptional compliance rates and high pass marks on all FAA, TSA, and individual carrier safety and security audits."
    }
  ];

  const leadershipCompetencies: CompetencyItem[] = [
    {
      title: "Multicultural Leadership",
      strong: "Global Operations:",
      desc: "Led, unified, and inspired diverse, high-performing multicultural teams of 130 - 1,500+ employees in high-volume transit environments across South Asia, Middle East, Europe and North America."
    },
    {
      title: "Talent Coaching & Training",
      strong: "Fast-Track Mentorship:",
      desc: "Established formal leadership training and mentoring frameworks, coaching and promoting 25+ supervisors into senior station manager roles."
    },
    {
      title: "Safety Leadership & Culture",
      strong: "Proactive Safety Campaigns:",
      desc: "Promoted an active-SIDA safety culture and rigorous risk mitigation, reducing ramp and workplace incidents by 30% through intensive coaching."
    },
    {
      title: "Change Management",
      strong: "Integration & Restructuring:",
      desc: "Orchestrated large-scale staff restructurings and workflow transitions during airline and ground-handler mergers with negligible operational disruption."
    },
    {
      title: "Labor Strategy & Positive Relations",
      strong: "Union Relations:",
      desc: "Expertly managed labor union negotiations, collective bargaining agreements, and conflict resolution across US and international markets."
    }
  ];

  // Territories Data (South Asia • Middle East • Europe • North America)
  const territoriesData: TerritoryItem[] = [
    {
      id: 'usa',
      name: 'North America',
      code: 'NA',
      role: 'North American Operations & Systems Leadership',
      details: 'Over 10 years of command across prime US-based ground service providers, automated systems integration, multi-site business operations, supply chain, retail/food safety compliance, and station compliance at major transit hubs.',
      x: '22%',
      y: '35%',
      achievements: [
        'Commanded multi-station operations with up to $20M P&L responsibility.',
        'Maintained exemplary compliance with FAA and TSA standards through proactive quality audits.',
        'Oversaw complex conventional and ICS automated sortation systems serving major carriers.'
      ],
      placements: [
        {
          company: 'Unifi Aviation Services',
          role: 'Station Manager / General Manager (Contract Assignment)',
          period: 'Jun 2025 - May 2026',
          location: 'Atlanta (ATL), GA',
          achievements: [
            'Direct operational command for a team of 350+ ground services staff at the world’s busiest hub.',
            'Monitor and measure on-time performance; set daily KPI targets, adjust staffing, and conduct real-time performance reviews.',
            'Develop employees by recruiting, training, and coaching supervisors/agents; implement safety standards reducing repeat complaints.',
            'Led irregular-operations response in coordination with airport stakeholders and airline leadership to minimize delays.'
          ]
        },
        {
          company: 'Vanderlande Industries',
          role: 'Operations Leader / Manager – ICS & Automated Sortation Systems',
          period: 'Jan 2023 - May 2025',
          location: 'Orlando (MCO), FL',
          achievements: [
            'Supervised and optimized staffing for 150+ automated sortation systems and operations personnel.',
            'Optimize asset utilization and system throughput to maximize revenue and control expenses.',
            'Cut system delay risk by leading control room response to alarms/congestion, reducing average disruption by 20%+.'
          ]
        },
        {
          company: 'John Menzies Aviation',
          role: 'Hub Operations Controller / Station Auditor & Compliance Leader',
          period: 'Oct 2019 - Jan 2023',
          location: 'Orlando (MCO), FL',
          achievements: [
            'Directly led 500+ ground handling and hub operations employees at Orlando Hub.',
            'Rebuilt station compliance program after failed audits, resulting in FAA audit pass within 5 months.',
            'Communicate procedural changes to supervisors and employees and ensure compliance; prepare audit reports.',
            'Plan aircraft routing and tail swaps by coordinating with Engineering and NCC; control daily TRAMC delays, achieving a 26% recovery rate through operational planning adjustments for Frontier Airlines at MCO.'
          ]
        },
        {
          company: 'MAA Business Group',
          role: 'Business Operations Manager | Multi-Site Safety & Compliance',
          period: 'Dec 2015 - Oct 2019',
          location: 'Fort Lauderdale, FL',
          achievements: [
            'Owned full P&L and safety programs for diverse business portfolio including food chain retail, grocery, hardware/software, produce, and courier operations across multiple sites.',
            'Developed site-specific safety programs aligned with OSHA standards for construction build-outs, retail operations, and warehouse/logistics functions. Adapted protocols to address site-specific risks.',
            'Managed third-party consultants for safety inspections and program development. Integrated consultant insights into enterprise standards and continuous improvement.',
            'Led training, onboarding, and investigations for all locations, ensuring regulatory compliance and reducing risk across business units.'
          ]
        }
      ]
    },
    {
      id: 'zrh',
      name: 'Europe',
      code: 'EU',
      role: 'European Station Operations & Audit Leadership',
      details: 'Commanded ground handling services and EASA compliance auditing at Zurich Airport (ZRH) for premium international flight portfolios.',
      x: '48%',
      y: '34%',
      achievements: [
        'Maintained 99.2% On-Time Performance (OTP) for all handled flight services.',
        'Achieved exemplary compliance scores across multiple EASA regulatory audits.',
        'Led 120+ multicultural staff, delivering top-tier ground service and safety metrics.'
      ]
    },
    {
      id: 'uae',
      name: 'Middle East',
      code: 'ME',
      role: 'Middle East Hub Operations (Emirates Group)',
      details: 'Sustain strong on-time performance and premium service standards in a complex 24/7 hub handling 1,200–1,300 daily flights for Emirates and 100+ airlines by directing check-in, gates, baggage, ramp, cargo and premium services.',
      x: '58%',
      y: '45%',
      achievements: [
        'Build a high-performing, service-focused culture by leading 1500+ team members through supervisory layers.',
        'Coached leaders and frontline staff to embed safety, security, and service excellence.',
        'Maintain full compliance with evolving security and regulatory requirements by working closely with airport authorities and enforcing security protocols.',
        'Directed Terminal 3 hub logistics covering 1,200+ daily international flights (including 500+ daily Emirates flights utilizing the world\'s largest aircraft with 500+ passenger capacity) under GCAA regulatory standards.'
      ]
    },
    {
      id: 'pak',
      name: 'South Asia',
      code: 'SA',
      role: 'South Asian Airline Operations Leadership (PIA)',
      details: 'Karachi (KHI) operations at Jinnah International Airport. Manage commercial ground handling for 26 international airline customers.',
      x: '61%',
      y: '41%',
      achievements: [
        'Regained the Aeroflot contract for PIA after its loss to a third-party handler and secured two additional airlines from competitors.',
        'Increased third-party handling revenue by approximately 20% within 12 months.',
        'Captured Xing Xiang Airlines (China) charter business and converted it into an annual Hajj season contract.',
        'Supervised 350+ staff across baggage, ramp, and passenger services handling 40–50 daily turns.'
      ]
    }
  ];

  // Calculated values for Simulator
  const simulatedSavings = useMemo(() => {
    const directSavings = (stationBudget * (efficiencySavings / 100));
    return directSavings + vendorNegotiation;
  }, [stationBudget, efficiencySavings, vendorNegotiation]);

  const simulatedROI = useMemo(() => {
    return ((simulatedSavings / stationBudget) * 100).toFixed(1);
  }, [simulatedSavings, stationBudget]);

  // Handle slide changing
  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 7);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 7) % 7);
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-200 font-sans flex flex-col overflow-x-hidden selection:bg-blue-500/30 selection:text-white">
      
      {/* Top Header / Brand Bar */}
      <header className="border-b border-slate-900 bg-[#06090f]/90 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]">
            <Plane className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wider text-white uppercase flex items-center gap-2">
              Aviation Executive Portfolio
            </h1>
            <p className="text-[11px] text-blue-400 font-bold uppercase tracking-widest">
              Station Manager / General Manager • Unifi
            </p>
          </div>
        </div>

        {/* Presentation vs Document Mode Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex">
            <button
              onClick={() => setViewMode('presentation')}
              className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                viewMode === 'presentation'
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              id="btn-view-presentation"
            >
              <Sliders className="w-3.5 h-3.5" />
              Briefing Deck
            </button>
            <button
              onClick={() => setViewMode('resume')}
              className={`px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                viewMode === 'resume'
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              id="btn-view-resume"
            >
              <FileText className="w-3.5 h-3.5" />
              Executive Resume
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
            id="btn-print-pdf"
            title="Download/Print PDF Resume"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>

          <div className="hidden md:block px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400 text-xs font-black uppercase tracking-widest shadow-[0_0_12px_rgba(59,130,246,0.15)]">
            V4.2 BRIEF
          </div>
        </div>
      </header>

      {/* VIEW MODE 1: INTERACTIVE PRESENTATION DECK */}
      {viewMode === 'presentation' && (
        <div className="flex-1 flex flex-col lg:flex-row">
          
          {/* Left Sidebar Menu (Slide Navigation) */}
          <aside className="w-full lg:w-72 bg-[#06090f] border-b lg:border-b-0 lg:border-r border-slate-900 p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Briefing Contents</p>
                <nav className="space-y-1">
                  {[
                    { index: 0, title: "Briefing Cover", icon: Plane },
                    { index: 1, title: "Executive Profile", icon: Award },
                    { index: 2, title: "US Station Leadership", icon: ShieldCheck },
                    { index: 3, title: "Global Operations", icon: Globe },
                    { index: 4, title: "Career Progression", icon: Layers },
                    { index: 5, title: "Core Competencies", icon: Briefcase },
                    { index: 6, title: "Financial Impact ROI", icon: Calculator },
                  ].map((slide) => {
                    const Icon = slide.icon;
                    const isActive = currentSlide === slide.index;
                    return (
                      <button
                        key={slide.index}
                        onClick={() => setCurrentSlide(slide.index)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all ${
                          isActive 
                            ? 'bg-blue-600/10 border-l-4 border-blue-500 text-white pl-4' 
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 pl-3'
                        }`}
                        id={`nav-slide-${slide.index}`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                          <span className="text-xs font-bold uppercase tracking-wider">{slide.title}</span>
                        </div>
                        <span className={`text-[10px] font-mono ${isActive ? 'text-blue-400 font-bold' : 'text-slate-600'}`}>
                          0{slide.index + 1}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Live Info Widget */}
              <div className="p-4 bg-slate-900/30 rounded-xl border border-slate-900 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-green-400">System Ready</p>
                </div>
                <div className="text-[11px] text-slate-400 leading-relaxed space-y-1">
                  <p className="font-bold text-slate-300">Target Role:</p>
                  <p>Station Manager / General Manager</p>
                  <p className="font-bold text-slate-300 mt-2">Compliance standards:</p>
                  <p>FAA, IATA, EASA certified</p>
                </div>
              </div>
            </div>

            {/* Quick Deck Instructions */}
            <div className="mt-8 pt-4 border-t border-slate-900 hidden lg:block text-[10px] text-slate-500 font-mono">
              <p>Use arrows below or side options to navigate through the slides.</p>
            </div>
          </aside>

          {/* Main Slide Screen */}
          <main className="flex-1 flex flex-col bg-[#05070a] p-6 sm:p-8 lg:p-12 justify-between">
            
            {/* Slide Content Display with CSS Transitions */}
            <div className="flex-grow flex flex-col justify-center min-h-[420px] max-w-5xl mx-auto w-full">
              
              {/* SLIDE 1: COVER BRIEFING */}
              {currentSlide === 0 && (
                <div className="animate-fadeIn space-y-8 py-4">
                  <div className="space-y-3">
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                      <Award className="w-3.5 h-3.5" />
                      Executive Aviation Profile
                    </span>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
                      Operational Precision. <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                        Global Hub Command.
                      </span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl font-light leading-relaxed">
                      Over three decades (30+ years) of elite command spearheading high-stakes station operations, multi-million-dollar aviation logistics, and critical labor union relations across premier global hubs.
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 bg-gradient-to-br from-slate-900 to-[#0a0f18] rounded-xl border border-slate-800/80 shadow-lg group hover:border-blue-500/40 transition-all">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-4 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-1">Fiscal Mastery</h3>
                      <p className="text-xs text-slate-400 leading-normal">Managed budgets up to <strong className="text-slate-200">$20M</strong> with a consistent 15% annual efficiency saving strategy.</p>
                    </div>

                    <div className="p-5 bg-gradient-to-br from-slate-900 to-[#0a0f18] rounded-xl border border-slate-800/80 shadow-lg group hover:border-blue-500/40 transition-all">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-4 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <Users className="w-5 h-5" />
                      </div>
                      <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-1">Global Teams</h3>
                      <p className="text-xs text-slate-400 leading-normal">Commanded teams of <strong className="text-slate-200">130 to 1,500+ staff</strong> at Hub station, across South Asia, Middle East, Europe and North America.</p>
                    </div>

                    <div className="p-5 bg-gradient-to-br from-slate-900 to-[#0a0f18] rounded-xl border border-slate-800/80 shadow-lg group hover:border-blue-500/40 transition-all">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-4 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-1">Hub Performance</h3>
                      <p className="text-xs text-slate-400 leading-normal">Secured a constant <strong className="text-slate-200">98.7% On-Time Performance (OTP)</strong> across dense widebody fleets.</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button 
                      onClick={() => setCurrentSlide(1)}
                      className="px-6 py-3 bg-blue-600 text-white font-bold uppercase text-xs tracking-widest rounded-lg hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center gap-2"
                      id="btn-start-briefing"
                    >
                      Begin Executive Briefing
                      <ChevronRight className="w-4 h-4 animate-pulse" />
                    </button>
                    <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
                      FAA, IATA, EASA Compliant
                    </span>
                  </div>
                </div>
              )}

              {/* SLIDE 2: PROFESSIONAL PROFILE */}
              {currentSlide === 1 && (
                <div className="animate-fadeIn space-y-6 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-4">
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 02</p>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">Professional Profile & Executive Summary</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                    {/* Expanded Profile Statement */}
                    <div className="md:col-span-7 flex flex-col justify-between p-6 bg-gradient-to-br from-slate-900 to-[#0a0f18] rounded-xl border border-slate-800/80 shadow-xl">
                      <div>
                        <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                          Executive Mandate
                        </h3>
                        {/* Shorter merged version from slide 8 feedback */}
                        <p className="text-sm leading-relaxed text-slate-300 text-justify">
                          A highly accomplished Aviation Executive with over three decades (30+ years) of elite command spearheading high-stakes station operations, scaling efficiency, and driving safety-first compliance cultures. Proven expertise as Station Manager / General Manager at Unifi, managing multi-station P&L budgets up to $20M with 15% YoY optimization. Strategic leader of diverse, multicultural teams, directing 130 to 1,500+ employees at a time in high-volume transit environments. This profound global expertise is backed by a distinguished international career executing mission-critical placements across South Asia, Middle East, Europe and North America, navigating complex airspace rules, multi-national cargo agreements, and managing transport division Crew transportations. Expert in advanced safety management systems (SMS), strict civil aviation regulatory compliance/audits, contract negotiations (generating $1.2M in optimized savings), staff development, and fostering positive, productive union relations with active executive flight and airport command credentials.
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 bg-slate-800/80 rounded text-[10px] font-mono text-slate-300">STN Manager / GM Unifi</span>
                        <span className="px-2.5 py-1 bg-slate-800/80 rounded text-[10px] font-mono text-slate-300">Union Bargaining</span>
                        <span className="px-2.5 py-1 bg-slate-800/80 rounded text-[10px] font-mono text-slate-300">P&L Management ($20M)</span>
                      </div>
                    </div>

                    {/* Stats Highlights & System Proficiency */}
                    <div className="md:col-span-5 flex flex-col gap-4 justify-between">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-4 bg-slate-950 rounded-lg border border-slate-900 text-center">
                          <p className="text-2xl font-black text-white">$20M+</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Portfolio Managed</p>
                        </div>
                        <div className="p-4 bg-slate-950 rounded-lg border border-slate-900 text-center">
                          <p className="text-2xl font-black text-white">1,500+</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">DXB Hub Staff</p>
                        </div>
                        <div className="p-4 bg-slate-950 rounded-lg border border-slate-900 text-center">
                          <p className="text-2xl font-black text-white">98.7%</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Departure OTP</p>
                        </div>
                        <div className="p-4 bg-slate-950 rounded-lg border border-slate-900 text-center">
                          <p className="text-2xl font-black text-white">30+ Yrs</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Aviation Career</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-900/20 border border-slate-800 rounded-lg space-y-3">
                        <div className="flex justify-between items-center border-b border-slate-800/60 pb-2">
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Systems & Applications (1992 - 2026)</h4>
                          <span className="text-[9px] text-blue-400 font-mono font-bold px-1.5 py-0.5 bg-blue-500/10 rounded">ECOSYSTEM</span>
                        </div>
                        
                        {/* Mini Tab Switcher */}
                        <div className="flex gap-1 overflow-x-auto pb-1 border-b border-slate-900/60 scrollbar-none">
                          {(['dcs', 'ops', 'baggage', 'admin'] as const).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setSystemTab(tab)}
                              className={`px-2 py-1 text-[9px] font-bold uppercase tracking-wider rounded font-mono transition-all shrink-0 ${
                                systemTab === tab
                                  ? 'bg-blue-500/15 border border-blue-500/30 text-blue-400'
                                  : 'border border-transparent text-slate-500 hover:text-slate-300'
                              }`}
                            >
                              {tab === 'dcs' && 'Airlines / DCS'}
                              {tab === 'ops' && 'Ops & Load'}
                              {tab === 'baggage' && 'Baggage / Cargo'}
                              {tab === 'admin' && 'Admin & HR'}
                            </button>
                          ))}
                        </div>

                        {/* Interactive Tab Content */}
                        <div className="space-y-2 text-[11px] h-[160px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                          {systemTab === 'dcs' && (
                            <div className="space-y-2 animate-fadeIn">
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Amadeus Altea, Sabre DCS & SabreSonic
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Core boarding, check-in, and transfer desk systems across JetBlue, Frontier, Emirates Airlines Group, and Menzies.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Navitaire New Skies DCS
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Primary gate-check, ancillary sales, and passenger processing suite for Spirit Airlines and Frontier Airlines.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> MACS, EMACS & DePak DCS
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Mercator Airport Control (MACS), Emirates Group EMACS Maintenance Control, and Pakistan International Airlines' (PIA) DePak DCS.
                                </p>
                              </div>
                            </div>
                          )}

                          {systemTab === 'ops' && (
                            <div className="space-y-2 animate-fadeIn">
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Weight & Balance: Altea & MACS
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Altea Load Management (integrated Loadsheet & Loadplan) and MACS Load Control modules for aircraft trimming, structural limits, and safety compliance.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Emirates Group Ground Ops Control
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Real-time SITA Type B telegraphic messaging systems monitoring UCM, LDM, CPM, and ECM messages, paired with SkyChain & CHAMP ULD management.
                                </p>
                              </div>
                            </div>
                          )}

                          {systemTab === 'baggage' && (
                            <div className="space-y-2 animate-fadeIn">
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Vanderlande VIBES & SCADA Grids
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  VIBES baggage suite & SCADA diagnostic control for Individual Carrier Systems (ICS) and Conventional auto-segregation belts.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> IBM Maximo Asset Management
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  CMMS suite for preventative maintenance scheduling, real-time belt repairs, digital record keeping, and fault logging.
                                </p>
                              </div>
                            </div>
                          )}

                          {systemTab === 'admin' && (
                            <div className="space-y-2 animate-fadeIn">
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> ADP Vantage & Kronos (UKG)
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  Unifi administrative database structures administering master employee databases, payroll records, and shift attendance tracking.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold text-white uppercase tracking-wide flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Inform GroundStar & Cornerstone LMS
                                </p>
                                <p className="text-slate-400 leading-normal pl-2.5">
                                  GroundStar roster scheduling engines alongside Cornerstone LMS for certified training records, SIDA clearance compliance, and shift logs.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Other Dimensions */}
                        <div className="border-t border-slate-900 pt-2 space-y-1 text-[10px] font-mono">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Audits & Rules:</span>
                            <span className="text-slate-300">FAA • TSA • EASA • GCAA • CAA</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Fleet Competency:</span>
                            <span className="text-slate-300">A380 • B777 • B787 • B737 • A320</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: UNITED STATE OPERATIONS & SYSTEMS LEADERSHIP */}
              {currentSlide === 2 && (
                <div className="animate-fadeIn space-y-6 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-2 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 03</p>
                      <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">United State Operations & Systems Leadership</h2>
                    </div>
                    <span className="text-[10px] bg-blue-500/15 border border-blue-500/30 text-blue-400 font-bold px-2.5 py-1 rounded font-mono uppercase tracking-widest">
                      USA STATUS • ACTIVE
                    </span>
                  </div>

                  {/* USA Status Callout Banner */}
                  <div className="bg-gradient-to-r from-blue-950/25 to-[#070b14] border border-blue-900/30 rounded-xl p-4 shadow-md">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20 text-blue-400 font-bold text-xs">
                        USA
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono font-bold">USA Status Mandate</p>
                        <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                          "Over 10 years of command across prime US-based ground service providers, automated systems integration, multi-site business operations, supply chain logistics, retail/food sector safety compliance, and station compliance at major transit hubs."
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Placements Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Left Column: Interactive Placement Selectors */}
                    <div className="lg:col-span-5 flex flex-col gap-3">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Select Command Era</p>
                      {territoriesData.find(t => t.id === 'usa')?.placements?.map((placement, idx) => {
                        const isSelected = selectedUSAPlacementIndex === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => setSelectedUSAPlacementIndex(idx)}
                            className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col justify-between h-full min-h-[90px] cursor-pointer group relative ${
                              isSelected
                                ? 'bg-gradient-to-r from-blue-950/20 to-slate-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                                : 'bg-slate-950/60 border-slate-900 hover:border-slate-800'
                            }`}
                          >
                            {/* Blue left-bar indicator */}
                            <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-r transition-all ${
                              isSelected ? 'bg-blue-500 h-10' : 'bg-transparent h-0'
                            }`} />

                            <div className="flex justify-between items-start gap-2 w-full pl-2">
                              <div>
                                <h4 className={`text-xs font-bold uppercase tracking-wide group-hover:text-blue-300 transition-colors ${
                                  isSelected ? 'text-blue-400' : 'text-white'
                                }`}>
                                  {placement.company}
                                </h4>
                                <p className="text-[10px] text-slate-500 font-mono mt-0.5">{placement.role}</p>
                              </div>
                              <span className={`text-[9px] font-mono uppercase shrink-0 px-2 py-0.5 rounded ${
                                isSelected ? 'bg-blue-500/20 text-blue-400 font-bold' : 'bg-slate-900 text-slate-400'
                              }`}>
                                {placement.period.split(' ')[0]} - {placement.period.split(' ').pop()}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column: Detailed Experience with achievements */}
                    <div className="lg:col-span-7 bg-[#060a12]/85 border border-slate-900 rounded-xl p-5 flex flex-col justify-between shadow-lg">
                      {(() => {
                        const placement = territoriesData.find(t => t.id === 'usa')?.placements?.[selectedUSAPlacementIndex] || territoriesData.find(t => t.id === 'usa')?.placements?.[0];
                        if (!placement) return null;
                        return (
                          <div className="space-y-4 h-full flex flex-col justify-between animate-fadeIn">
                            <div>
                              <div className="border-b border-slate-900 pb-3">
                                <div className="flex justify-between items-center text-[10px] font-mono">
                                  <span className="text-blue-400 font-bold uppercase tracking-widest">Active Command Briefing</span>
                                  <span className="text-slate-500">{placement.location}</span>
                                </div>
                                <h3 className="text-white text-base font-black uppercase mt-1.5 leading-tight tracking-wide">
                                  {placement.role}
                                </h3>
                                <p className="text-[11px] text-slate-400 font-bold uppercase mt-1 tracking-wider">
                                  {placement.company} • <span className="text-blue-400">{placement.period}</span>
                                </p>
                              </div>

                              <div className="space-y-4 pt-3">
                                <div className="space-y-2">
                                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Key Accomplishments & SLA Success</h4>
                                  <div className="space-y-2">
                                    {placement.achievements.map((ach, idx) => (
                                      <div key={idx} className="flex items-start gap-3 bg-slate-950/50 p-3 rounded-lg border border-slate-900 text-xs text-slate-300 leading-relaxed font-light hover:border-blue-500/10 transition-colors">
                                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                        <span>{ach}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                              <span>Station Code: {placement.location.split('(')[1]?.split(')')[0] || 'US_STN'}</span>
                              <span>FAA & TSA Audited: Exemplary Status</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                  </div>
                </div>
              )}

              {/* SLIDE 4: INTERACTIVE GLOBAL OPERATIONS MAP */}
              {currentSlide === 3 && (
                <div className="animate-fadeIn space-y-6 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-2">
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 04</p>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">Global Operations & Footprint</h2>
                  </div>

                  <p className="text-xs text-slate-400">
                    With an expansive career bridging multiple continents, the executive has commanded stations and shaped standards across six global territories. Click on a highlighted marker to view regional leadership focus.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* SVG/Interactive Graphic Map */}
                    <div className="lg:col-span-7 bg-[#060a12] border border-slate-900 rounded-xl p-4 relative min-h-[250px] sm:min-h-[300px] overflow-hidden flex flex-col justify-center">
                      
                      {/* Stylized Tech Grid Background */}
                      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none"></div>
                      
                      {/* Stylized world grid connections (simulated lines) */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M 120,120 Q 220,90 350,150 T 450,130" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4" />
                        <path d="M 350,150 Q 280,180 200,160" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3" />
                        <path d="M 350,150 Q 380,120 420,110" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3" />
                      </svg>

                      {/* Map Title Overlay */}
                      <div className="absolute top-3 left-4 text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em] pointer-events-none">
                        Interactive Footprint Radar
                      </div>

                      {/* Map Pins */}
                      <div className="relative w-full h-44 sm:h-52">
                        {territoriesData.map((t) => {
                          const isSelected = selectedTerritoryId === t.id;
                          return (
                            <button
                              key={t.id}
                              onClick={() => {
                                setSelectedTerritoryId(t.id);
                                setSelectedUSAPlacement(0);
                              }}
                              className="absolute transition-all transform -translate-x-1/2 -translate-y-1/2 focus:outline-none group"
                              style={{ left: t.x, top: t.y }}
                              id={`map-pin-${t.id}`}
                            >
                              <span className="absolute inline-flex h-6 w-6 rounded-full bg-blue-500/30 animate-ping opacity-75"></span>
                              <div className={`relative w-7 h-7 rounded-full flex items-center justify-center border text-[9px] font-black tracking-tighter shadow-lg transition-all ${
                                isSelected 
                                  ? 'bg-blue-500 text-white border-blue-400 scale-125 shadow-[0_0_15px_#3b82f6]' 
                                  : 'bg-slate-900 text-slate-300 border-slate-700 group-hover:border-blue-400 group-hover:text-white'
                              }`}>
                                {t.code}
                              </div>
                              
                              {/* Label tooltip */}
                              <span className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-slate-950 text-[9px] text-white font-bold py-0.5 px-2.5 rounded border border-slate-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                {t.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 justify-center border-t border-slate-900/60 pt-3">
                        {territoriesData.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => {
                              setSelectedTerritoryId(t.id);
                              setSelectedUSAPlacement(0);
                            }}
                            className={`px-2 py-1 text-[10px] font-bold uppercase rounded border transition-all ${
                              selectedTerritoryId === t.id
                                ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-black'
                                : 'bg-transparent border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                            }`}
                          >
                            {t.code}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Regional Achievements Block */}
                    <div className="lg:col-span-5 flex flex-col justify-between p-5 bg-slate-900/40 border border-slate-800 rounded-xl shadow-lg">
                      {(() => {
                        const activeTerritory = territoriesData.find(t => t.id === selectedTerritoryId) || territoriesData[0];
                        return (
                          <div className="space-y-4 h-full flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start border-b border-slate-800 pb-2 mb-2">
                                <div>
                                  <h3 className="text-white font-bold text-sm tracking-wide uppercase">{activeTerritory.name}</h3>
                                  <p className="text-[10px] text-blue-400 font-mono font-medium">{activeTerritory.role}</p>
                                </div>
                                <span className="text-[10px] bg-blue-500/20 border border-blue-500/30 text-blue-400 font-bold px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                                  {activeTerritory.code} Status
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed mb-4 italic">
                                "{activeTerritory.details}"
                              </p>

                              {activeTerritory.placements ? (
                                <div className="space-y-3">
                                  <div className="flex flex-wrap gap-1 border-b border-slate-800 pb-2 mb-1">
                                    {activeTerritory.placements.map((p, idx) => {
                                      const isSelected = selectedUSAPlacement === idx;
                                      const label = p.company.includes('Unifi') 
                                        ? 'Unifi' 
                                        : p.company.includes('Vanderlande') 
                                        ? 'Vanderlande' 
                                        : p.company.includes('Menzies') 
                                        ? 'Menzies'
                                        : p.company.includes('MAA')
                                        ? 'MAA Group'
                                        : p.company;
                                      return (
                                        <button
                                          key={idx}
                                          onClick={() => setSelectedUSAPlacement(idx)}
                                          className={`px-2 py-1 text-[9px] font-mono font-bold rounded transition-all ${
                                            isSelected
                                              ? 'bg-blue-500 text-white font-black shadow-[0_0_8px_rgba(59,130,246,0.5)]'
                                              : 'bg-slate-950 text-slate-400 border border-slate-800/80 hover:text-slate-200 hover:border-slate-700'
                                          }`}
                                        >
                                          {label}
                                        </button>
                                      );
                                    })}
                                  </div>
                                  
                                  {(() => {
                                    const p = activeTerritory.placements[selectedUSAPlacement] || activeTerritory.placements[0];
                                    return (
                                      <div className="space-y-3 animate-fadeIn">
                                        <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-900">
                                          <p className="text-[9px] font-mono text-blue-400 uppercase font-semibold">
                                            {p.company} • {p.period}
                                          </p>
                                          <h5 className="text-xs font-bold text-white mt-0.5">{p.role}</h5>
                                          <p className="text-[9px] text-slate-500 font-mono mt-0.5">{p.location}</p>
                                        </div>
                                        
                                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Key Achievements</h4>
                                        <ul className="space-y-2">
                                          {p.achievements.map((ach, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                                              <span>{ach}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    );
                                  })()}
                                </div>
                              ) : (
                                <>
                                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Key Achievements</h4>
                                  <ul className="space-y-2">
                                    {activeTerritory.achievements.map((ach, idx) => (
                                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                                        <span>{ach}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </>
                              )}
                            </div>

                            <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                              <span>Location Footprint: Active</span>
                              <span>Total Global Coverage: 6 Countries</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 5: 30-YEAR DUAL-REGION CAREER PROGRESSION */}
              {currentSlide === 4 && (
                <div className="animate-fadeIn space-y-6 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-2">
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 05</p>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">30-Year Career Roadmap & Progression</h2>
                  </div>

                  {/* Consolidated timeline description */}
                  <p className="text-xs text-slate-400">
                    A dual-region, multi-decade career path showing leadership across major USA and International transit hubs, segregated into distinct command eras.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Left Column: Dual-Lane Timeline Selector */}
                    <div className="lg:col-span-7 bg-slate-950/80 border border-slate-900 rounded-xl p-4 overflow-y-auto max-h-[380px] custom-scrollbar grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Lane 1: USA Command Era */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 pb-2 border-b border-slate-900">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
                          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest font-mono">USA Command (2015-2026)</span>
                        </div>
                        <div className="relative border-l border-slate-900 ml-2 pl-3 space-y-2.5 py-1">
                          {timelineData.filter(item => ['unifi', 'vanderlande', 'menzies', 'maa'].includes(item.id)).map((item) => {
                            const isSelected = selectedTimelineId === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setSelectedTimelineId(item.id)}
                                className={`w-full text-left relative pl-3 pb-1 transition-all block focus:outline-none group ${
                                  isSelected 
                                    ? 'opacity-100 scale-[1.01]' 
                                    : 'opacity-55 hover:opacity-90'
                                }`}
                                id={`timeline-select-${item.id}`}
                              >
                                {/* Node indicator */}
                                <div className={`absolute -left-[17px] top-2 w-2 h-2 rounded-full transition-all ${
                                  isSelected 
                                    ? 'bg-blue-500 ring-4 ring-blue-500/20 shadow-[0_0_10px_#3b82f6]' 
                                    : 'bg-slate-800 group-hover:bg-slate-700'
                                }`}></div>

                                <div className={`p-2 rounded-lg border transition-all ${
                                  isSelected 
                                    ? 'bg-blue-950/20 border-blue-500/30' 
                                    : 'bg-slate-950/40 border-transparent hover:border-slate-900'
                                }`}>
                                  <div className="flex justify-between items-center text-[8px] font-mono text-slate-500">
                                    <span>{item.period}</span>
                                  </div>
                                  <h4 className="text-[11px] font-bold text-white uppercase mt-0.5 tracking-wide group-hover:text-blue-300">
                                    {item.company}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 font-light truncate">
                                    {item.role.split(' – ')[0].split(' / ')[0]}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Lane 2: International Hub Era */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 pb-2 border-b border-slate-900">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></div>
                          <span className="text-[10px] font-black text-red-400 uppercase tracking-widest font-mono">International (1992-2015)</span>
                        </div>
                        <div className="relative border-l border-slate-900 ml-2 pl-3 space-y-2.5 py-1">
                          {timelineData.filter(item => ['zrh', 'ek-lead', 'pia'].includes(item.id)).map((item) => {
                            const isSelected = selectedTimelineId === item.id;
                            return (
                              <button
                                key={item.id}
                                onClick={() => setSelectedTimelineId(item.id)}
                                className={`w-full text-left relative pl-3 pb-1 transition-all block focus:outline-none group ${
                                  isSelected 
                                    ? 'opacity-100 scale-[1.01]' 
                                    : 'opacity-55 hover:opacity-90'
                                }`}
                                id={`timeline-select-${item.id}`}
                              >
                                {/* Node indicator */}
                                <div className={`absolute -left-[17px] top-2 w-2 h-2 rounded-full transition-all ${
                                  isSelected 
                                    ? 'bg-red-500 ring-4 ring-red-500/20 shadow-[0_0_10px_#ef4444]' 
                                    : 'bg-slate-800 group-hover:bg-slate-700'
                                }`}></div>

                                <div className={`p-2 rounded-lg border transition-all ${
                                  isSelected 
                                    ? 'bg-red-950/20 border-red-500/30' 
                                    : 'bg-slate-950/40 border-transparent hover:border-slate-900'
                                }`}>
                                  <div className="flex justify-between items-center text-[8px] font-mono text-slate-500">
                                    <span>{item.period}</span>
                                  </div>
                                  <h4 className="text-[11px] font-bold text-white uppercase mt-0.5 tracking-wide group-hover:text-red-300">
                                    {item.company}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 font-light truncate">
                                    {item.role.split(' – ')[0].split(' / ')[0]}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Dynamic Achievement Details for Selected Era */}
                    <div className="lg:col-span-5 flex flex-col justify-between p-5 bg-gradient-to-br from-slate-900 to-[#0a0f18] border border-slate-800 rounded-xl shadow-lg">
                      {(() => {
                        const activeItem = timelineData.find(item => item.id === selectedTimelineId) || timelineData[0];
                        return (
                          <div className="space-y-4 h-full flex flex-col justify-between">
                            <div>
                              <div className="border-b border-slate-800 pb-3">
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">{activeItem.period} Role Details</span>
                                  <span className="text-xs text-white font-mono uppercase bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/50">
                                    {activeItem.company}
                                  </span>
                                </div>
                                <h3 className="text-white text-base font-black uppercase mt-1.5 leading-tight tracking-wide">
                                  {activeItem.role}
                                </h3>
                                <p className="text-[11px] text-slate-500 italic flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3 h-3 text-blue-500 shrink-0" />
                                  {activeItem.location}
                                </p>
                              </div>

                              <div className="space-y-3 pt-3">
                                <p className="text-xs text-slate-300 leading-relaxed font-light">
                                  {activeItem.description}
                                </p>
                                
                                <div className="space-y-2">
                                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Key Accomplishments</h4>
                                  <div className="space-y-1.5">
                                    {activeItem.highlights.map((h, i) => (
                                      <div key={i} className="flex items-start gap-2 bg-slate-950/45 p-2 rounded border border-slate-900 text-xs text-slate-300 leading-relaxed font-light">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                                        <span>{h}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                              <span>Hub Logistics Operations</span>
                              <span>FAA / IATA / EASA Aligned</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                  </div>
                </div>
              )}

              {/* SLIDE 6: CORE COMPETENCIES */}
              {currentSlide === 5 && (
                <div className="animate-fadeIn space-y-5 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-2">
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 06</p>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">Core Competencies & Impact</h2>
                  </div>

                  <p className="text-xs text-slate-400">
                    Three decades of airport station leadership, refined into ten measurable, high-impact competency categories divided into fiscal and global personnel leadership.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                    
                    {/* Panel A: P&L & Performance */}
                    <div className="p-5 bg-[#060a12]/85 border border-slate-800/80 rounded-2xl shadow-xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                          <h3 className="text-white font-black text-sm uppercase tracking-[0.12em] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></span>
                            P&L & Performance Management
                          </h3>
                          <span className="text-[10px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-bold px-2 py-0.5 rounded font-mono">
                            $20M+ Portfolio
                          </span>
                        </div>
                        
                        <ul className="space-y-3">
                          {plCompetencies.map((comp, i) => (
                            <li key={i} className="flex items-start gap-3 bg-slate-950/30 p-2.5 rounded border border-slate-900 hover:border-blue-500/20 transition-colors">
                              <span className="w-5 h-5 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-black flex items-center justify-center shrink-0 border border-blue-500/20 mt-0.5">
                                0{i + 1}
                              </span>
                              <div className="text-xs">
                                <strong className="text-white font-semibold block sm:inline mr-1">{comp.title}:</strong>
                                <span className="text-slate-300 font-light leading-relaxed">{comp.desc}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <p className="text-[10px] font-mono text-slate-500 text-right mt-4 italic">
                        Metric-Driven Hub Operations
                      </p>
                    </div>

                    {/* Panel B: People Leadership */}
                    <div className="p-5 bg-[#060a12]/85 border border-slate-800/80 rounded-2xl shadow-xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                          <h3 className="text-white font-black text-sm uppercase tracking-[0.12em] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></span>
                            People & Global Leadership
                          </h3>
                          <span className="text-[10px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider font-semibold">
                            GLOBAL LEADERSHIP
                          </span>
                        </div>

                        <ul className="space-y-3">
                          {leadershipCompetencies.map((comp, i) => (
                            <li key={i} className="flex items-start gap-3 bg-slate-950/30 p-2.5 rounded border border-slate-900 hover:border-blue-500/20 transition-colors">
                              <span className="w-5 h-5 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-black flex items-center justify-center shrink-0 border border-blue-500/20 mt-0.5">
                                0{i + 1}
                              </span>
                              <div className="text-xs">
                                <strong className="text-white font-semibold block sm:inline mr-1">{comp.title}:</strong>
                                <span className="text-slate-300 font-light leading-relaxed">{comp.desc}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-[10px] font-mono text-slate-500 text-right mt-4 italic">
                        Multicultural Personnel Orchestration
                      </p>
                    </div>

                  </div>
                </div>
              )}

              {/* SLIDE 7: FINANCIAL IMPACT OPTIMIZER SIMULATOR */}
              {currentSlide === 6 && (
                <div className="animate-fadeIn space-y-6 py-2">
                  <div className="border-b border-slate-800 pb-4 mb-2">
                    <p className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Section 07</p>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">Operational ROI Calculator / Simulator</h2>
                  </div>

                  <p className="text-xs text-slate-400">
                    Interact with the sliders below to simulate how the executive's historical metrics (15% operational efficiency improvements and strategic vendor renegotiations) optimize station budgets and maximize fiscal returns.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Control Sliders */}
                    <div className="md:col-span-6 bg-[#060a12]/90 border border-slate-900 rounded-xl p-5 space-y-5">
                      <h3 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2 mb-3">
                        <Sliders className="w-4 h-4 text-blue-500" />
                        Simulation Variables
                      </h3>

                      {/* Slider 1: Station Budget */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                          <span className="text-slate-400">Station P&L Budget:</span>
                          <span className="text-white font-mono">${(stationBudget / 1000000).toFixed(1)}M</span>
                        </div>
                        <input
                          type="range"
                          min={5000000}
                          max={30000000}
                          step={1000000}
                          value={stationBudget}
                          onChange={(e) => setStationBudget(Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-600 font-mono">
                          <span>$5M</span>
                          <span>$30M (Unifi/EK Scale)</span>
                        </div>
                      </div>

                      {/* Slider 2: Efficiency Savings */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                          <span className="text-slate-400">Target Efficiency Saving:</span>
                          <span className="text-blue-400 font-mono">{efficiencySavings}%</span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={25}
                          step={1}
                          value={efficiencySavings}
                          onChange={(e) => setEfficiencySavings(Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-600 font-mono">
                          <span>5% Min</span>
                          <span>15% (Proven Avg)</span>
                          <span>25% Max</span>
                        </div>
                      </div>

                      {/* Slider 3: Vendor renegotiations */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                          <span className="text-slate-400">Contract Negotiation Savings:</span>
                          <span className="text-white font-mono">${(vendorNegotiation / 1000).toLocaleString()}k</span>
                        </div>
                        <input
                          type="range"
                          min={200000}
                          max={3000000}
                          step={100000}
                          value={vendorNegotiation}
                          onChange={(e) => setVendorNegotiation(Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-600 font-mono">
                          <span>$200k</span>
                          <span>$1.2M (Proven Ground Handling)</span>
                          <span>$3.0M Max</span>
                        </div>
                      </div>
                    </div>

                    {/* ROI Outputs */}
                    <div className="md:col-span-6 bg-gradient-to-br from-slate-900 to-[#0a0f18] border border-slate-800 rounded-xl p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                      {/* Decorative background glow */}
                      <div className="absolute -right-16 -top-16 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

                      <div className="space-y-4">
                        <h3 className="text-blue-400 font-black text-xs uppercase tracking-widest border-b border-slate-800/80 pb-2 flex justify-between items-center">
                          <span>Calculated Fiscal Deliverables</span>
                          <span className="text-[9px] font-mono text-slate-500">Live ROI Math</span>
                        </h3>

                        <div className="space-y-4 py-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-400 uppercase tracking-wider">Direct Operational Savings:</span>
                            <span className="text-sm font-mono text-white font-bold">
                              +${(stationBudget * (efficiencySavings / 100)).toLocaleString(undefined, {maximumFractionDigits: 0})}
                            </span>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-xs text-slate-400 uppercase tracking-wider">Negotiation Cost Reductions:</span>
                            <span className="text-sm font-mono text-white font-bold">
                              +${vendorNegotiation.toLocaleString()}
                            </span>
                          </div>

                          <div className="border-t border-slate-800/80 pt-4 flex justify-between items-end">
                            <div>
                              <span className="text-xs text-blue-500 font-bold uppercase tracking-wider block">Total Projected Savings:</span>
                              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                                ${simulatedSavings.toLocaleString(undefined, {maximumFractionDigits: 0})}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Station Budget ROI:</span>
                              <span className="text-lg font-mono font-black text-green-400">
                                {simulatedROI}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg text-xs leading-relaxed text-slate-400 flex items-start gap-2.5 mt-4">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Proven Track Record:</strong> This model mirrors the <strong>15% YoY optimization</strong> and <strong>$1.2M ground support renegotiation</strong> executed during the executive's senior station leadership tenure.
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>

            {/* Slide Navigation Bottom Bar */}
            <footer className="mt-8 pt-4 border-t border-slate-900/60 flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={handlePrevSlide}
                  className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all cursor-pointer"
                  title="Previous Slide"
                  id="btn-slide-prev"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all cursor-pointer"
                  title="Next Slide"
                  id="btn-slide-next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Dots */}
              <div className="hidden sm:flex items-center gap-1.5">
                {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      currentSlide === idx 
                        ? 'bg-blue-500 ring-2 ring-blue-500/20 w-6' 
                        : 'bg-slate-800 hover:bg-slate-700'
                    }`}
                    title={`Slide 0${idx + 1}`}
                  />
                ))}
              </div>

              {/* Current slide numeric indicator */}
              <div className="text-xs text-slate-500 font-mono font-bold">
                SLIDE <span className="text-white">0{currentSlide + 1}</span> / 07
              </div>
            </footer>

          </main>
        </div>
      )}

      {/* VIEW MODE 2: EXPLICIT EXECUTIVE SINGLE-SCROLL RESUME */}
      {viewMode === 'resume' && (
        <div className="flex-1 bg-[#05070a] p-6 sm:p-12 lg:p-16 max-w-4xl mx-auto w-full space-y-10 animate-fadeIn">
          
          {/* Resume Header */}
          <div className="border-b-2 border-blue-600 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-end gap-4">
            <div className="space-y-1 text-left">
              <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                Aviation Executive Portfolio
              </h1>
              <h2 className="text-blue-400 font-bold tracking-widest text-sm uppercase">
                Station Manager / General Manager • Unifi
              </h2>
              <p className="text-slate-400 text-[10px] tracking-wider font-mono">
                Compliance: FAA/TSA • EASA • IATA • GCAA • CAA • Systems: Sabre • Altea • MACS • DePak • Vanderlande • Unifi Admin
              </p>
            </div>
            <div className="text-right text-xs font-mono text-slate-500">
              <p>Email: contact.aviation.exec@gmail.com</p>
              <p>Security Status: Full Executive SIDA & Command Credentials</p>
              <p>Status: CONFIDENTIAL_EXEC_V4.2</p>
            </div>
          </div>

          {/* Core Profile */}
          <section className="space-y-3">
            <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.25em] border-b border-slate-900 pb-1.5">
              Professional Profile
            </h3>
            {/* Shortened merged paragraph from Slide 8 instructions */}
            <p className="text-sm leading-relaxed text-slate-300 text-justify font-light">
              A highly accomplished Aviation Executive with over three decades (30+ years) of elite command spearheading high-stakes station operations, scaling efficiency, and driving safety-first compliance cultures. Proven expertise as Station Manager / General Manager at Unifi, managing multi-station P&L budgets up to $20M with 15% YoY optimization. Strategic leader of diverse, multicultural teams, directing 130 to 1,500+ employees at a time in high-volume transit environments. This profound global expertise is backed by a distinguished international career executing mission-critical placements across South Asia, Middle East, Europe and North America, navigating complex airspace rules, multi-national cargo agreements, and managing transport division Crew transportations. Expert in advanced safety management systems (SMS), strict civil aviation regulatory compliance/audits, contract negotiations (generating $1.2M in optimized savings), staff development, and fostering positive, productive union relations with active executive flight and airport command credentials.
            </p>
          </section>

          {/* Skills / Key Strengths Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.25em] border-b border-slate-900 pb-1.5 flex justify-between">
                <span>P&L & Performance Management</span>
                <span className="text-[10px] font-mono text-slate-500">$20M Portfolio</span>
              </h3>
              <ul className="space-y-2">
                {plCompetencies.map((c, i) => (
                  <li key={i} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                    <div>
                      <strong className="text-white font-bold">{c.title}: </strong>
                      <span className="font-light">{c.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.25em] border-b border-slate-900 pb-1.5 flex justify-between">
                <span>People & Global Leadership</span>
                <span className="text-[10px] font-mono text-slate-500">Up to 1,500+ Staff/Stn</span>
              </h3>
              <ul className="space-y-2">
                {leadershipCompetencies.map((c, i) => (
                  <li key={i} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                    <div>
                      <strong className="text-white font-bold">{c.title}: </strong>
                      <span className="font-light">{c.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Professional History */}
          <section className="space-y-6">
            <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.25em] border-b border-slate-900 pb-1.5">
              Professional Experience
            </h3>

            <div className="space-y-6">
              {/* Unifi */}
              <div className="relative pl-6 border-l-2 border-blue-500">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-500"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Station Manager / General Manager – Contract Assignment
                  </h4>
                  <span className="text-xs font-mono text-blue-400 font-bold">Jun 2025 - May 2026</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Unifi Aviation Services • Atlanta Hartsfield-Jackson (ATL), GA
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Direct operational authority and profit-loss command across primary aviation hubs. Managed day-to-day customer service operations for 350+ staff across multiple airline accounts at the world's busiest hub, accountable for safety, on-time performance, labor cost, and service quality.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Direct operational command for a team of 350+ ground services staff at the world’s busiest hub.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Monitor and measure on-time performance; set daily KPI targets, adjust staffing, and conduct real-time performance reviews.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Develop employees by recruiting, training, and coaching supervisors/agents; implement safety standards reducing repeat complaints.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Lead irregular-operations response in coordination with airport stakeholders and airline leadership to minimize delays.</span>
                  </li>
                </ul>
              </div>

              {/* Vanderlande */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Operations Leader / Manager – ICS & Automated Sortation Systems
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">Jan 2023 - May 2025</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Vanderlande Industries • Orlando International Airport (MCO), FL
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Direct 24/7 operations and lead 150+ staff for integrated conventional and ICS automated baggage sortation systems supporting multiple airlines; maintain 99.5%+ baggage SLA performance at peak volumes of 25,000+ bags per day.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Supervised and optimized staffing for 150+ automated sortation systems and operations personnel.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Optimize asset utilization and system throughput to maximize revenue and control expenses.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Cut system delay risk by leading control room response to alarms/congestion, reducing average disruption by 20%+.</span>
                  </li>
                </ul>
              </div>

              {/* Menzies */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Hub Operations Controller / Station Auditor & Compliance Leader
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">Oct 2019 - Jan 2023</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  John Menzies Aviation • Orlando International Airport (MCO), FL
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Direct day-to-day performance and lead 500+ employees from the operations control center for 70–80 daily turns; manage routings, aircraft parking, and resource allocation within capacity constraints.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Directly led 500+ ground handling and hub operations employees at Orlando Hub.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Rebuilt station compliance program after failed audits, resulting in FAA audit pass within 5 months.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Communicate procedural changes to supervisors and employees and ensure compliance; prepare audit reports.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Plan aircraft routing and tail swaps by coordinating with Engineering and NCC; control daily TRAMC delays, achieving a 26% recovery rate through operational planning adjustments for Frontier Airlines at MCO.</span>
                  </li>
                </ul>
              </div>

              {/* MAA Business Group */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Business Operations Manager | Multi-Site Safety & Compliance
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">Dec 2015 - Oct 2019</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  MAA BUSINESS GROUP • Fort Lauderdale, FL
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Owned full P&L and safety programs for diverse business portfolio including food chain retail, grocery, hardware/software, produce, and courier operations across multiple sites. Developed site-specific safety programs aligned with OSHA standards for construction build-outs, retail operations, and warehouse/logistics functions.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Owned full P&L and safety programs for diverse business portfolio including food chain retail, grocery, hardware/software, produce, and courier operations across multiple sites.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Developed site-specific safety programs aligned with OSHA standards for construction build-outs, retail operations, and warehouse/logistics functions. Adapted protocols to address site-specific risks.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Managed third-party consultants for safety inspections and program development. Integrated consultant insights into enterprise standards and continuous improvement.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Led training, onboarding, and investigations for all locations, ensuring regulatory compliance and reducing risk across business units.</span>
                  </li>
                </ul>
              </div>

              {/* Emirates Progression (8 Roles Merged Into One Timeline Segment) */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Station Leadership – Hub / International Placements (8 Sequential Roles)
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">May 1998 - Nov 2015</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Emirates Group • Dubai International Airport (DXB) Hub
                </p>
                
                {/* 8 Emirates roles list */}
                <div className="bg-slate-950 p-3 rounded border border-slate-900 mt-2 text-xs">
                  <p className="text-slate-300 font-medium mb-1">Roles Executed Sequentially:</p>
                  <ol className="list-decimal list-inside grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-400 font-light">
                    <li>Senior leadership DXB HUB</li>
                    <li>Department Controller</li>
                    <li>Weight and Balance Officer</li>
                    <li>Safety and Compliance Officer (Auditor)</li>
                    <li>HUB Operation Officer (Auto baggage sortation system)</li>
                    <li>Airport Operations Supervisor above and below the wings</li>
                    <li>Operations Supervisor (Ramp & Baggage)</li>
                    <li>Ground operations team leader</li>
                  </ol>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Sustain strong on-time performance and premium service standards in a complex 24/7 hub handling 1,200–1,300 daily flights for Emirates and 100+ airlines by directing check-in, gates, baggage, ramp, cargo, and premium services.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Build a high-performing, service-focused culture by leading 1500+ team members through supervisory layers.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Coach leaders and frontline staff to embed safety, security, and service excellence while maintaining GCAA and international compliant audits.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Maintain full compliance with evolving security and regulatory requirements by working closely with airport authorities and enforcing security protocols.</span>
                  </li>
                </ul>
              </div>

              {/* Switzerland (ZRH) */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Station Operations Manager & Compliance Auditor
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">Jun 2009 - Apr 2012</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  AVIATION GROUND SERVICES • Zurich Airport (ZRH), Switzerland
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Directed station ground handling operations, compliance audits, and passenger service delivery at Zurich Airport (ZRH). Ensured seamless partner carrier integration and strict adherence to European aviation safety standards (EASA).
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Managed station-level operations and service quality audits at Zurich (ZRH) for multiple premium carrier accounts under EASA regulations.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Overhauled local safety management systems (SMS), consistently achieving outstanding safety ratings across consecutive regulatory inspections.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Coordinated with airport authorities, Swiss federal agencies, and slot coordinators to ensure 99.2% on-time departure performance.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Led a cross-functional team of 120+ passenger and ramp service agents, driving a culture of high service and safety excellence.</span>
                  </li>
                </ul>
              </div>

              {/* PIA */}
              <div className="relative pl-6 border-l-2 border-slate-800">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-700"></div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">
                    Foreign Airline Handling Leader (26 International Airlines)
                  </h4>
                  <span className="text-xs font-mono text-slate-500 font-bold">Sep 1992 - May 1998</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  PIA (Pakistan International Airlines) • Jinnah International Airport (KHI), Karachi, Pakistan
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 text-justify font-light">
                  Managed commercial ground handling for 26 international airline customers; oversaw 350+ staff across baggage, ramp, and passenger services handling 40–50 daily turns.
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300 font-light">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Regain the Aeroflot contract for PIA after its loss to a third-party handler and secure two additional airlines from competitors, increasing third-party handling revenue by approximately 20% within 12 months.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Capture Xing Xiang Airlines (China) charter business and convert it into an annual Hajj season contract, adding a recurring revenue stream.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Implement staffing plans and turnaround controls, improving on-time departure performance 8–10% and reducing ground delay minutes 15%.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 font-bold shrink-0">›</span>
                    <span>Chair daily performance reviews with airline customers and station leadership; drive corrective actions that cut repeat service issues 25% and improve satisfaction scores.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Systems and credentials */}
          <section className="pt-4 border-t border-slate-900 text-center text-xs text-slate-500 font-mono">
            <p>Aviation Executive Portfolio of Station Operations Command</p>
            <p className="text-[10px] text-slate-600 mt-1">
              Confidential Summary • Compliance: FAA/TSA • EASA • IATA • GCAA • CAA • Systems: Sabre / Altea / MACS / DePak / Vanderlande / Unifi Admin
            </p>
          </section>

        </div>
      )}

      {/* Global Footer Details */}
      <footer className="mt-auto border-t border-slate-900 bg-[#04060b] px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span>Compliance Standards: FAA / IATA / EASA</span>
        </div>
        <div className="flex flex-wrap gap-4 justify-center">
          <span>Systems: Sabre / Altea / MACS / DePak / Vanderlande / Unifi Admin</span>
          <span className="text-slate-800">|</span>
          <span>Target Location: Global Stations / USA</span>
        </div>
        <div className="text-blue-500 font-bold tracking-widest text-[10px]">
          CONFIDENTIAL_EXEC_V4.2
        </div>
      </footer>

    </div>
  );
}
