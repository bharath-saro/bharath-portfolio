"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'shopify' | 'woocommerce' | 'wordpress'>('shopify');

  const shopifyProjects = [
    {
      title: "Decker Clothings",
      category: "Shopify Store",
      image: "/decker-clothing.png",
      link: "https://www.deckerclothings.com/",
      desc: "High-end fashion retail storefront built on Shopify. Designed with interactive layout dynamics and custom product pages, specializing as a premium men's clothing brand.",
      tags: ["Shopify Liquid", "E-Commerce", "Custom Sections", "Tailwind CSS"]
    },
    {
      title: "Miyo Fresh",
      category: "Shopify Store",
      image: "/miyofresh-toothpaste.png",
      link: "https://miyofresh.com/",
      desc: "India's first 100% organic toothpaste brand e-commerce storefront. Engineered with intuitive ingredient checkers, product listings, and local shipping gateways.",
      tags: ["Shopify Liquid", "E-Commerce", "UX Design", "Page Speed"]
    },
    {
      title: "Supervision Opticals UAE",
      category: "Shopify Store",
      image: "/supervision-optical.png",
      link: "https://www.supervisionopticaluae.com/",
      desc: "Designer eyewear and prescription lenses boutique e-commerce storefront. Developed as a high-performance shopping destination and my premier UAE storefront project.",
      tags: ["Shopify Liquid", "E-Commerce", "Custom Sections", "Tailwind CSS"]
    },
    {
      title: "Safety Impex",
      category: "Shopify Store",
      image: "/safetyimpex.png",
      link: "https://safetyimpexin.com/",
      desc: "Official dealer of ROWE oil company from Germany. Designed as a high-performance Shopify auto-lubricant store with rich category filters.",
      tags: ["Shopify Liquid", "E-Commerce", "ROWE Lubricants", "API Integration"]
    },
    {
      title: "Hitech Innovations",
      category: "Shopify Store",
      image: "/hitech-rebar.png",
      link: "https://thehitechinnovations.com/",
      desc: "Premium Shopify industrial supplier storefront specializing in FGC rebars and structural profiles, featuring quick item inquiries.",
      tags: ["Shopify Liquid", "E-Commerce", "Rebars & Profiles", "UX Design"]
    },
    {
      title: "Kovai Sarees",
      category: "Shopify Store",
      image: "/kovai-sarees.png",
      link: "https://kovaisarees.com/",
      desc: "Sleek Shopify saree clothing boutique for women, showcasing luxury fabrics, dynamic cart filters, and seamless checkouts.",
      tags: ["Shopify Liquid", "E-Commerce", "Saree Boutique", "Checkout Flow"]
    },
    {
      title: "Organic 1947",
      category: "Shopify Store",
      image: "/organic1947.png",
      link: "https://organic1947.com/",
      desc: "Home-made organic food products e-commerce store. Designed with clean category navigations, dynamic product catalogs, and fast speed.",
      tags: ["Shopify Liquid", "E-Commerce", "Organic Foods", "SEO"]
    },
    {
      title: "TSS Agro Foods",
      category: "Shopify Store",
      image: "/tssagrofoods.png",
      link: "https://tssagrofoods.in/",
      desc: "E-commerce flagship store specialized in premium grain and rice brands distribution. Features wholesale catalogs and localized order flows.",
      tags: ["Shopify Liquid", "E-Commerce", "Rice Brands", "B2B / B2C"]
    },
    {
      title: "Cartvia",
      category: "Shopify Store",
      image: "/cartvia.png",
      link: "https://cartvia.in/",
      desc: "Direct-to-consumer e-commerce importing hub featuring trending lifestyle accessories. Engineered with automated fulfillment and product imports.",
      tags: ["Shopify Liquid", "E-Commerce", "Import Catalog", "Checkout Flow"]
    }
  ];

  const woocommerceProjects = [
    {
      title: "Raja Milk Dairy",
      category: "WooCommerce Store",
      image: "/rajamilkdiary.png",
      link: "https://rajamilkdiary.com/",
      desc: "Organic dairy products e-commerce store built on WordPress & WooCommerce. Features interactive ghee and paneer sections and custom delivery settings.",
      tags: ["WooCommerce", "WordPress", "Organic Dairy", "Elementor"]
    },
    {
      title: "Sri Vishnu Biotech",
      category: "WooCommerce Store",
      image: "/srivishnubiotech.png",
      link: "https://srivishnubiotech.com/",
      desc: "Flagship agricultural biotech store selling organic sugarcane jaggery powder and nutrients. Built using optimized checkout and catalog pipelines.",
      tags: ["WooCommerce", "WordPress", "Agricultural Biotech", "Checkout Flow"]
    },
    {
      title: "Kitch n Classic",
      category: "WooCommerce Store",
      image: "/kitchnclassic.png",
      link: "https://kitchnclassic.com/",
      desc: "Home appliances, chimneys, and kitchenware e-commerce storefront. Designed with dynamic custom order forms and Stripe checkouts.",
      tags: ["WooCommerce", "WordPress", "Kitchen Appliances", "Responsive UI"]
    }
  ];

  const wordpressProjects = [
    {
      title: "Cleaners #1 Laundry",
      category: "WordPress Website",
      image: "/cleaners1laundry.png",
      link: "https://cleaners1laundry.com/",
      desc: "",
      tags: []
    },
    {
      title: "Thamarai School",
      category: "WordPress Website",
      image: "/thamarai.png",
      link: "https://thamarai.edu.in/",
      desc: "",
      tags: []
    },
    {
      title: "Yukti Jobs",
      category: "WordPress Website",
      image: "/yuktijobs.png",
      link: "https://yuktijobs.com/",
      desc: "",
      tags: []
    },
    {
      title: "Rhythm Hospital",
      category: "WordPress Website",
      image: "/rhythmhospital.png",
      link: "https://rhythmhospitalerode.com/",
      desc: "",
      tags: []
    },
    {
      title: "E6 Car Spa",
      category: "WordPress Website",
      image: "/e6carspa.png",
      link: "https://e6carspa.com/",
      desc: "",
      tags: []
    },
    {
      title: "NECS UAE",
      category: "WordPress Website",
      image: "/necs.png",
      link: "https://necs.ae/",
      desc: "",
      tags: []
    },
    {
      title: "Terre Equipment",
      category: "WordPress Website",
      image: "/terreequipment.png",
      link: "https://terreequipment.com/",
      desc: "",
      tags: []
    },
    {
      title: "Zion Construction",
      category: "WordPress Website",
      image: "/zionerode.png",
      link: "https://zionerode.com/",
      desc: "",
      tags: []
    },
    {
      title: "VRR Construction",
      category: "WordPress Website",
      image: "/vrrconstruction.png",
      link: "https://vrrconstruction.in/",
      desc: "",
      tags: []
    },
    {
      title: "ECG Nameplate",
      category: "WordPress Website",
      image: "/ecgnameplate.png",
      link: "https://ecgnameplate.com/",
      desc: "",
      tags: []
    },
    {
      title: "Madhura Insure",
      category: "WordPress Website",
      image: "/madhurainsur.png",
      link: "https://madhurainsur.com/",
      desc: "",
      tags: []
    },
    {
      title: "GIB Erode",
      category: "WordPress Website",
      image: "/giberode.png",
      link: "https://www.giberode.com/",
      desc: "",
      tags: []
    }
  ];

  const activeProjects = projectFilter === 'shopify'
    ? shopifyProjects
    : projectFilter === 'woocommerce'
      ? woocommerceProjects
      : wordpressProjects;

  // Form handling
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // Scroll spy to highlight active menu item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "projects", "about", "experience", "education", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Projects", id: "projects" },
    { label: "About Me", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#12131c] text-slate-100 font-sans selection:bg-[#5e60e7]/30 selection:text-[#5e60e7]">

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.05] bg-[#12131c]/80 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            {/* Elegant Book Icon like Lendex */}
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#5e60e7] transition-transform duration-300 group-hover:scale-110"
              >
                <path
                  d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 2H20V17H6C5.20435 17 4.44129 17.3161 3.87868 17.8787C3.31607 18.4413 3 19.2044 3 20C3 20.7956 3.31607 21.5587 3.87868 22.1213C4.44129 22.6839 5.20435 23 6 23H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-white group-hover:text-[#5e60e7] transition-colors">
              Bharath S
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-[15px] font-medium tracking-wide transition-colors duration-300 hover:text-[#5e60e7] ${activeSection === item.id ? "text-[#5e60e7]" : "text-slate-400"
                  }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Hire Me CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/20 text-sm font-medium tracking-wide text-white hover:bg-[#5e60e7] hover:border-[#5e60e7] transition-all duration-300 group"
            >
              Hire Me
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &raquo;
              </span>
            </a>
          </div>

          {/* Mobile Menu Burger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/[0.05] bg-[#12131c] px-6 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-[15px] font-medium tracking-wide transition-colors py-1 ${activeSection === item.id ? "text-[#5e60e7]" : "text-slate-400"
                  }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-white/20 text-sm font-medium tracking-wide text-white hover:bg-[#5e60e7] hover:border-[#5e60e7] transition-all duration-300"
            >
              Hire Me &raquo;
            </a>
          </div>
        )}
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow">

        {/* HERO SECTION */}
        <section
          id="home"
          className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center py-20 px-6 overflow-hidden"
        >
          {/* Subtle Background Glows */}
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#5e60e7]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">

            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
              {/* Role Title (on top of Name) */}
              <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-sm md:text-base uppercase mb-4 block animate-fade-in">
                Web Developer
              </span>

              {/* Name Heading with Wavy Underline */}
              <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] font-bold text-white tracking-tight leading-[1.1] mb-8 select-none">
                <span className="relative inline-block wavy-underline pb-4">
                  Bharath S
                </span>
              </h1>

              {/* Description */}
              <p className="max-w-lg text-lg md:text-xl text-slate-400 font-light leading-relaxed mb-10">
                E-commerce Web Developer with 2 years of experience building and maintaining online stores end-to-end — from product setup through checkout, payment, and fulfillment.
              </p>

              {/* Get Resume Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 text-[15px] font-semibold text-white bg-white/[0.02] backdrop-blur-sm hover:border-[#5e60e7] hover:text-[#5e60e7] hover:bg-[#5e60e7]/5 transition-all duration-300 group cursor-pointer"
                >
                  Get Resume
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-slate-400 group-hover:text-[#5e60e7] transition-colors"
                  >
                    <path
                      d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2.45825 12C3.73228 7.94288 7.52261 5 12.0003 5C16.4779 5 20.2682 7.94288 21.5423 12C20.2682 16.0571 16.4779 19 12.0003 19C7.52261 19 3.73228 16.0571 2.45825 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Photo Column */}
            <div className="lg:col-span-5 flex justify-center items-center relative py-10 lg:py-0">

              {/* Concentric Circles Background Decoration */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-90 sm:scale-100">
                <div className="w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] border border-white/[0.03] rounded-full absolute" />
                <div className="w-[520px] h-[520px] sm:w-[660px] sm:h-[660px] border border-white/[0.02] rounded-full absolute animate-spin-slow" />
              </div>

              {/* Floating Social & Skill Icons - Brought to the front (z-20) */}
              <div className="absolute inset-0 pointer-events-none z-20">
                {/* 1. LinkedIn - Original brand color (Idle, no float animation) */}
                <div className="absolute top-[18%] right-[2%] sm:right-[6%] pointer-events-auto">
                  <a
                    href="https://www.linkedin.com/in/bharath-saravanakumar-70756624a/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-14 h-14 rounded-full bg-[#0A66C2] flex items-center justify-center hover:scale-110 shadow-[0_4px_20px_rgba(10,102,194,0.35)] transition-all duration-300 text-white"
                    aria-label="LinkedIn"
                  >
                    <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                </div>

                {/* 2. Behance - Real uploaded icon (Idle, no float animation) */}
                <div className="absolute bottom-[20%] right-[2%] sm:right-[6%] pointer-events-auto">
                  <a
                    href="https://www.behance.net"
                    target="_blank"
                    rel="noreferrer"
                    className="w-14 h-14 flex items-center justify-center p-0.5 hover:scale-115 transition-all duration-300 drop-shadow-[0_4px_15px_rgba(0,87,255,0.4)]"
                    aria-label="Behance"
                  >
                    <Image
                      src="/behance.png"
                      alt="Behance"
                      width={56}
                      height={56}
                      className="object-contain rounded-2xl"
                    />
                  </a>
                </div>

                {/* 3. Photoshop - Real uploaded icon (Floating) */}
                <div className="absolute top-[18%] left-[2%] sm:left-[6%] pointer-events-auto animate-float-photoshop">
                  <div
                    className="w-14 h-14 rounded-2xl bg-white/[0.02] backdrop-blur-sm flex items-center justify-center p-2.5 border border-white/[0.08] hover:scale-110 shadow-lg hover:border-[#31A8FF]/40 transition-all duration-300 select-none"
                    aria-label="Adobe Photoshop"
                    title="Adobe Photoshop"
                  >
                    <Image
                      src="/photoshop.png"
                      alt="Photoshop"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 4. WordPress - Real uploaded icon (Floating) */}
                <div className="absolute top-[44%] left-[-2%] sm:left-[0%] pointer-events-auto animate-float-wordpress">
                  <div
                    className="w-14 h-14 rounded-full bg-white/[0.02] backdrop-blur-sm flex items-center justify-center p-2 border border-white/[0.08] hover:scale-110 shadow-lg hover:border-[#0073aa]/40 transition-all duration-300 select-none"
                    aria-label="WordPress"
                    title="WordPress"
                  >
                    <Image
                      src="/wordpress.png"
                      alt="WordPress"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 5. WooCommerce - Real uploaded icon (Floating) */}
                <div className="absolute bottom-[20%] left-[2%] sm:left-[6%] pointer-events-auto animate-float-woocommerce">
                  <div
                    className="w-14 h-14 rounded-full bg-white/[0.02] backdrop-blur-sm flex items-center justify-center p-2 border border-white/[0.08] hover:scale-110 shadow-lg hover:border-[#96588a]/40 transition-all duration-300 select-none"
                    aria-label="WooCommerce"
                    title="WooCommerce"
                  >
                    <Image
                      src="/woocommerce.png"
                      alt="WooCommerce"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 6. Shopify - Real uploaded icon (Floating) */}
                <div className="absolute top-[-4%] left-[43%] pointer-events-auto animate-float-shopify">
                  <div
                    className="w-14 h-14 rounded-full bg-white/[0.02] backdrop-blur-sm flex items-center justify-center p-2 border border-white/[0.08] hover:scale-110 shadow-lg hover:border-[#95bf47]/40 transition-all duration-300 select-none"
                    aria-label="Shopify"
                    title="Shopify"
                  >
                    <Image
                      src="/shopify.png"
                      alt="Shopify"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* 7. Cinematography - Real uploaded icon (Floating) */}
                <div className="absolute bottom-[-4%] left-[43%] pointer-events-auto animate-float-cinema">
                  <div
                    className="w-14 h-14 rounded-full bg-white/[0.02] backdrop-blur-sm flex items-center justify-center p-2 border border-white/[0.08] hover:scale-110 shadow-lg hover:border-[#E11D48]/40 transition-all duration-300 select-none"
                    aria-label="Cinematography"
                    title="Cinematography"
                  >
                    <Image
                      src="/video-camera.png"
                      alt="Cinematography"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Headshot Image Container - Resized larger to occupy more space */}
              <div className="relative w-[340px] h-[340px] sm:w-[450px] sm:h-[450px] md:w-[480px] md:h-[480px] rounded-full overflow-hidden border border-white/10 bg-slate-900 shadow-2xl scale-95 transition-transform duration-500 hover:scale-100 z-10">
                <Image
                  src="/profile-v3.jpg"
                  alt="Bharath S Portrait"
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 640px) 340px, 480px"
                />
              </div>

            </div>
          </div>
        </section>

        {/* PROJECTS SECTION (Moved above About Me, bg-slate shadow-border styled) */}
        <section id="projects" className="py-24 px-6 bg-[#161724]/40 border-b border-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div>
                <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-xs uppercase mb-3 block">
                  Showcase
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">
                  Featured Projects
                </h2>
              </div>
              <p className="text-slate-400 font-light mt-4 md:mt-0 max-w-sm">
                A curated selection of e-commerce storefronts and corporate websites representing my technical capabilities.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 max-w-3xl mx-auto bg-black/20 p-1.5 border border-white/[0.04] rounded-2xl">
              {[
                { id: 'shopify', label: 'Shopify Sites' },
                { id: 'woocommerce', label: 'WooCommerce Sites' },
                { id: 'wordpress', label: 'WordPress Sites' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setProjectFilter(tab.id as any)}
                  className={`flex-1 min-w-[130px] px-6 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${projectFilter === tab.id
                      ? 'bg-[#5e60e7] text-white shadow-lg shadow-[#5e60e7]/20 scale-105'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.02]'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Category Center title */}
            <div className="text-center mb-12">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white tracking-wide uppercase">
                {projectFilter === 'shopify' ? 'Shopify Sites' : projectFilter === 'woocommerce' ? 'WooCommerce Sites' : 'WordPress Sites'}
              </h3>
              <div className="w-16 h-1 bg-[#5e60e7] mx-auto mt-4 rounded-full" />
            </div>

            {/* 3-Column Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {activeProjects.map((proj, idx) => (
                <div key={idx} className="group relative flex flex-col h-full">
                  {/* Subtle Colored Neon Glow Backdrop */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#5e60e7] via-[#9b5de5] to-[#e11d48] rounded-[24px] opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700 -z-10" />

                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col h-full bg-white border border-slate-200/50 rounded-3xl overflow-hidden group-hover:border-[#5e60e7]/30 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_50px_rgba(94,96,231,0.12)] transition-all duration-500 hover:-translate-y-1.5"
                  >
                    {/* Mockup Image Display Box */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        className="object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-xs text-white bg-[#5e60e7] px-4 py-2 rounded-full font-bold shadow-lg tracking-wide">
                          Visit Live Store →
                        </span>
                      </div>
                    </div>

                    {/* Project Meta details below image */}
                    <div className="p-6 flex flex-col flex-grow justify-between">
                      <div>
                        {/* Pulse indicator category */}
                        <span className="flex items-center gap-2 text-[10px] text-[#5e60e7] font-bold tracking-widest uppercase mb-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#5e60e7] animate-pulse" />
                          {proj.category}
                        </span>

                        <h4 className="text-slate-900 text-lg font-bold tracking-wide mb-3 group-hover:text-[#5e60e7] transition-colors duration-300 uppercase">
                          {proj.title}
                        </h4>
                        {proj.desc && (
                          <p className="text-slate-600 group-hover:text-slate-700 text-sm font-light leading-relaxed mb-6 transition-colors duration-300">
                            {proj.desc}
                          </p>
                        )}
                      </div>

                      <div>
                        {/* Tags list */}
                        {proj.tags && proj.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 mb-4">
                            {proj.tags.map((tag) => (
                              <span key={tag} className="text-[10px] text-slate-600 group-hover:text-[#5e60e7] font-medium bg-slate-50 group-hover:bg-[#5e60e7]/10 px-2.5 py-1 rounded-full border border-slate-200/60 group-hover:border-[#5e60e7]/20 transition-all duration-300">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Interactive CTA link */}
                        <div className="flex items-center text-xs text-[#5e60e7] font-semibold tracking-wider uppercase transition-colors duration-300 group-hover:text-[#4a4cd8] pt-1">
                          <span>{proj.category.includes("Website") ? "Visit Site" : "Visit Store"}</span>
                          <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME SECTION (Moved below Projects, bg-dark styled) */}
        <section id="about" className="py-24 px-6 bg-[#12131c]">
          <div className="max-w-5xl mx-auto">
            <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-xs uppercase mb-3 block">
              Biography
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-10">
              About Me
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-7 text-slate-400 font-light space-y-6 leading-relaxed text-base md:text-lg">
                <p>
                  Hello! My name is <strong className="text-white font-medium">Bharath</strong>. I am a 22-year-old <strong className="text-white font-medium">Shopify and WordPress Developer & E-Commerce Expert</strong> with <strong className="text-white font-medium">2 years of hands-on experience</strong> designing, launching, and optimizing premium online stores.
                </p>
                <p>
                  Beyond standalone storefront development, I have extensive proficiency managing seller dashboards and scaling sales channels across top e-commerce marketplaces, including <strong className="text-white font-medium">Amazon, Flipkart, and Meesho</strong>.
                </p>
                <p>
                  I also bring a strong creative edge to my technical work—proficient in <strong className="text-white font-medium">Graphic Designing using Photoshop</strong>, and working as an experienced <strong className="text-white font-medium">Cinematographer</strong> specializing in high-converting social media promotional videos and professional product shoots.
                </p>
              </div>

              {/* Skills Box */}
              <div className="md:col-span-5 bg-white/[0.01] border border-white/[0.06] rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                <h3 className="text-white font-semibold text-lg mb-6">Expertise & Skills</h3>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Shopify Liquid",
                    "WordPress & WooCommerce",
                    "E-Commerce Expert",
                    "Amazon Seller Central",
                    "Flipkart & Meesho",
                    "Adobe Photoshop",
                    "Cinematography",
                    "Product Shoots",
                    "Social Media Promotion",
                    "Responsive Web Design",
                    "SEO & Speed Tuning"
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] text-xs text-slate-300 font-medium hover:border-[#5e60e7] hover:text-white transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-24 px-6 bg-[#12131c] border-t border-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-xs uppercase mb-3 block">
              Professional Journey
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-16">
              Work Experience
            </h2>

            {/* Two-Column Layout (Matching Screenshot Style) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Headline, Bio & Action Keys */}
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#fbbf24] text-slate-900 shadow-md select-none">
                  Hi, Bharath Here ✍️
                </span>

                <h3 className="font-sans text-3xl md:text-5xl font-bold text-white leading-[1.15]">
                  A passionate developer <br />
                  <span className="text-slate-400 font-light">who builds premium e-commerce</span> <br />
                  storefronts & media campaigns.
                </h3>

                <p className="text-slate-400 font-light text-base md:text-lg leading-relaxed max-w-xl">
                  During my professional tenure at <a href="https://webase.co.in/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#5e60e7] underline transition-colors font-medium">Webase</a> from <strong className="text-white font-medium">August 2024 to June 2026</strong>, I gained profound experience mastering my skills. This office served as the core foundation where I learned to develop high-performance Shopify & WooCommerce e-commerce platforms, coordinate professional cinematography, and direct social media product shoots.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="https://webase.co.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#fb5200] to-[#fbc300] hover:scale-105 shadow-lg shadow-[#fb5200]/20 active:scale-95 transition-all duration-300"
                  >
                    Visit Webase Office
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-slate-300 hover:text-white bg-slate-800/40 border border-slate-700/60 hover:bg-slate-800/80 hover:border-slate-600/80 active:scale-95 hover:scale-105 transition-all duration-300"
                  >
                    See My Portfolio
                  </a>
                </div>
              </div>

              {/* Right Column: Visual Portrait & Logo Box */}
              <div className="lg:col-span-5 relative bg-white/[0.01] border border-white/[0.04] rounded-3xl p-8 sm:p-12 overflow-visible shadow-2xl flex flex-col justify-center min-h-[400px]">
                {/* Available / Location Indicators */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for work
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-semibold bg-white/[0.04] text-slate-300 border border-white/[0.08]">
                    🇮🇳 India
                  </span>
                </div>

                {/* Centered Webase Logo with Glow */}
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto bg-white/[0.02] border border-white/[0.08] rounded-[32px] overflow-hidden flex items-center justify-center shadow-2xl hover:scale-105 hover:border-[#fb5200]/30 transition-all duration-500 group/logo">
                  <div className="absolute -inset-0.5 bg-[#fb5200]/10 opacity-0 group-hover/logo:opacity-100 blur-lg transition-opacity duration-500" />
                  <a href="https://webase.co.in/" target="_blank" rel="noopener noreferrer" className="relative w-[75%] h-[75%] flex items-center justify-center">
                    <Image
                      src="/webase-logo.png"
                      alt="Webase Logo"
                      fill
                      className="object-contain filter brightness-110 drop-shadow-[0_0_15px_rgba(251,82,0,0.15)] group-hover/logo:scale-105 transition-transform duration-500"
                    />
                  </a>
                </div>

                {/* Left Floating Quote Bubble */}
                <div className="absolute top-[35%] -left-[12%] max-w-[200px] bg-slate-950/95 border border-white/[0.08] rounded-2xl p-3.5 shadow-2xl backdrop-blur-md hover:scale-105 transition-transform duration-300 hidden sm:block">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fb5200] animate-ping" />
                    <span className="text-[9px] text-[#fb5200] font-bold uppercase tracking-wider">Webase Hub</span>
                  </div>
                  <p className="text-[10px] text-slate-300 font-light leading-relaxed">
                    "I gained all my core skills here, learning to develop enterprise stores and direct professional cinematography."
                  </p>
                </div>

                {/* Right Floating Quote Bubble */}
                <div className="absolute bottom-[8%] -right-[8%] max-w-[200px] bg-[#fef3c7] border border-[#f59e0b]/20 rounded-2xl p-3.5 shadow-2xl hover:scale-105 transition-transform duration-300 hidden sm:block">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] text-[#b45309] font-bold uppercase tracking-wider">Acquired Growth</span>
                    <span className="text-[10px]">✨</span>
                  </div>
                  <p className="text-[10px] text-[#78350f] font-light leading-relaxed">
                    "A transformative experience from Aug 2024 to June 2026 driving real-world products and video promotions."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-24 px-6 bg-[#161724]/40 border-y border-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-xs uppercase mb-3 block">
              Qualifications
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-16">
              Education
            </h2>

            {/* Timeline */}
            <div className="relative border-l border-white/[0.06] pl-6 md:pl-10 space-y-12">
              {[
                {
                  period: "Nov 2021 – Apr 2025",
                  degree: "B.Tech, Information Technology",
                  school: "Velalar College of Engineering and Technology, Erode, Tamil Nadu",
                  desc: "CGPA: 7.0",
                },
                {
                  period: "2020 - 2021",
                  degree: "Higher Secondary Education (12th Grade)",
                  school: "PKP Matriculation Higher Secondary School, Erode",
                  desc: "Score: 505 / 600",
                },
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node Point */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 border-[#5e60e7] bg-[#12131c] group-hover:bg-[#5e60e7] group-hover:shadow-[0_0_10px_#5e60e7] transition-all duration-300" />

                  <span className="inline-block text-xs font-semibold text-[#5e60e7] mb-2 tracking-wider">
                    {item.period}
                  </span>
                  <h3 className="text-white text-lg md:text-xl font-bold mb-1.5 group-hover:text-[#5e60e7] transition-colors">
                    {item.degree}
                  </h3>
                  <p className="text-slate-300 text-sm font-medium mb-3">{item.school}</p>
                  <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed max-w-2xl">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <span className="text-[#5e60e7] font-medium tracking-[0.2em] text-xs uppercase mb-3 block">
              Collaboration
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-16">
              Get In Touch
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* Contact Info Cards */}
              <div className="lg:col-span-5 space-y-6">
                {/* Email Card */}
                <div className="bg-white/[0.01] border border-white/[0.06] rounded-2xl p-6 flex items-center gap-4 hover:border-[#5e60e7]/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#5e60e7]/10 flex items-center justify-center text-[#5e60e7] shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-0.5">Email</span>
                    <a href="mailto:bharathsaravanakumarg@gmail.com" className="text-white hover:text-[#5e60e7] font-medium transition-colors break-all text-sm">
                      bharathsaravanakumarg@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="bg-white/[0.01] border border-white/[0.06] rounded-2xl p-6 flex items-center gap-4 hover:border-[#5e60e7]/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#5e60e7]/10 flex items-center justify-center text-[#5e60e7] shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-0.5">Phone</span>
                    <a href="tel:+916379338981" className="text-white hover:text-[#5e60e7] font-medium transition-colors text-sm">
                      +91 6379338981
                    </a>
                  </div>
                </div>

                {/* WhatsApp Redirect Card */}
                <div className="bg-white/[0.01] border border-white/[0.06] rounded-2xl p-6 flex items-center gap-4 hover:border-emerald-500/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.466 0 9.921-4.45 9.924-9.919.002-2.648-1.03-5.139-2.906-7.017C16.514 1.791 14.029.762 11.383.762c-5.461 0-9.907 4.45-9.911 9.922 0 1.626.486 3.203 1.41 4.611l-1.01 3.694 3.775-.992zM17.48 14.65c-.297-.15-1.758-.867-2.03-.967-.273-.099-.471-.15-.669.15-.198.298-.767.967-.94 1.165-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.174.2-.298.3-.496.099-.198.05-.372-.025-.521-.075-.15-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-0.5">WhatsApp</span>
                    <a href="https://wa.me/916379338981" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors text-sm flex items-center gap-1">
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-white/[0.01] border border-white/[0.06] rounded-2xl p-6 flex items-center gap-4 hover:border-[#5e60e7]/30 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-[#5e60e7]/10 flex items-center justify-center text-[#5e60e7] shrink-0">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-0.5">Location</span>
                    <span className="text-white font-medium text-sm leading-relaxed block">
                      Solar, Erode 638002, Tamilnadu, India
                    </span>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="flex gap-4 pt-2">
                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/bharath-saravanakumar-70756624a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/10 flex items-center justify-center text-slate-400 hover:text-[#0a66c2] hover:scale-110 shadow-md transition-all duration-300 cursor-pointer"
                    title="LinkedIn"
                  >
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/mowlish_407/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/[0.02] border border-white/[0.08] hover:border-[#e1306c]/50 hover:bg-[#e1306c]/10 flex items-center justify-center text-slate-400 hover:text-[#e1306c] hover:scale-110 shadow-md transition-all duration-300 cursor-pointer"
                    title="Instagram"
                  >
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Message Contact Form */}
              <div className="lg:col-span-7 bg-white/[0.01] border border-white/[0.06] rounded-2xl p-8 backdrop-blur-sm">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full bg-[#12131c] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#5e60e7] transition-colors text-sm"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full bg-[#12131c] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#5e60e7] transition-colors text-sm"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      className="w-full bg-[#12131c] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#5e60e7] transition-colors text-sm resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#5e60e7] hover:bg-[#4f46e5] text-white rounded-xl font-medium tracking-wide text-sm transition-colors shadow-lg shadow-[#5e60e7]/10 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Send Message
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path
                        d="M5 12H19M19 12L12 5M19 12L12 19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {formSubmitted && (
                    <p className="text-green-400 text-sm font-medium text-center animate-fade-in">
                      Thank you! Your message was sent successfully. (Mock submission)
                    </p>
                  )}
                </form>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.05] bg-[#0c0d13] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold tracking-tight text-white">Bharath S</span>
            <span className="text-slate-600 text-sm font-light">| Portfolio</span>
          </div>

          <p className="text-xs text-slate-500 font-light">
            &copy; {new Date().getFullYear()} Bharath S. All rights reserved.
          </p>
        </div>
      </footer>

      {/* RESUME MODAL POPUP */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all duration-300">
          <div className="relative w-full max-w-5xl h-[85vh] bg-[#191b26] border border-white/10 rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <h3 className="font-serif text-xl font-semibold text-white">Bharath S | Resume</h3>
              <div className="flex items-center gap-4">
                <a
                  href="/resume.pdf"
                  download="Bharath_S_Resume.pdf"
                  className="px-4 py-1.5 rounded-lg border border-white/10 text-xs text-slate-300 hover:bg-[#5e60e7] hover:border-[#5e60e7] hover:text-white transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF
                </a>
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            {/* Body */}
            <div className="flex-1 bg-slate-950 p-2">
              <iframe
                src="/resume.pdf"
                className="w-full h-full border-none rounded-lg"
                title="Bharath S Resume"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
