import React, { useState, useEffect } from 'react';

// Main App component
const App = () => {
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scrolling for navigation
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter text-gray-800">
      {/* Tailwind CSS CDN */}
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md rounded-b-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">AI Architect</div>
          <div className="hidden md:flex space-x-6">
            <NavItem id="home" label="Home" activeSection={activeSection} onClick={scrollToSection} />
            <NavItem id="about" label="About" activeSection={activeSection} onClick={scrollToSection} />
            <NavItem id="services" label="Services" activeSection={activeSection} onClick={scrollToSection} />
            <NavItem id="portfolio" label="Portfolio" activeSection={activeSection} onClick={scrollToSection} />
            <NavItem id="contact" label="Contact" activeSection={activeSection} onClick={scrollToSection} />
          </div>
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white pt-16">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up">
            Transform Your Business with <span className="text-yellow-300">Intelligent Automation</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-0 animate-fade-in-up animation-delay-500">
            Leveraging AI, Data, and Creative Expertise to Streamline Operations and Drive Growth.
          </p>
          <button
            onClick={() => scrollToSection('services')}
            className="bg-white text-indigo-700 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-100 transition duration-300 transform hover:scale-105 opacity-0 animate-fade-in-up animation-delay-1000"
          >
            Explore Our Services
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 mb-8">About AI Architect</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            At AI Architect, we believe in empowering small businesses to thrive in the digital age by harnessing the power of Artificial Intelligence. With a unique blend of expertise in AI automation, data analysis, ICT, copywriting, front-end development, and virtual assistance, we offer comprehensive solutions tailored to your specific needs.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our mission is to simplify complex AI concepts and implement practical, impactful automations that save you time, reduce costs, and unlock new growth opportunities. We don't just build tools; we craft intelligent systems that integrate seamlessly into your operations, backed by compelling content and intuitive user interfaces.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 text-center mb-12">Our Specialized Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Custom AI Automation"
              description="Streamline your operations with AI-powered workflows. From automated lead generation and customer support chatbots to internal process optimization, we build solutions that save you time and resources."
              icon="⚙️"
            />
            <ServiceCard
              title="AI-Powered Content & SEO"
              description="Elevate your brand's voice and online presence. We combine AI-assisted content generation with expert copywriting to create high-converting marketing materials, blog posts, and SEO strategies."
              icon="✍️"
            />
            <ServiceCard
              title="Data Analysis & Visualization"
              description="Turn raw data into actionable insights. We use AI to analyze market trends, predict customer behavior, and build interactive dashboards that help you make informed business decisions."
              icon="📊"
            />
          </div>
        </div>
      </section>

      {/* Portfolio/Case Studies Section */}
      <section id="portfolio" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-700 text-center mb-12">Our Work in Action</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <CaseStudyCard
              title="Automating Lead Qualification for 'SwiftStart Consulting'"
              description="SwiftStart Consulting, a small business, struggled with manually sifting through unqualified leads. We implemented an AI-powered chatbot on their website that pre-qualifies visitors based on custom criteria. Using our copywriting skills, we crafted engaging chatbot scripts that felt natural and professional. The front-end integration ensured a seamless user experience. This automation reduced their sales team's lead qualification time by 60% and increased qualified leads by 30%."
              tags={['AI Automation', 'Chatbot Development', 'Copywriting', 'Front-End Integration']}
            />
            <CaseStudyCard
              title="Enhanced Content Strategy for 'EcoBloom Organics'"
              description="EcoBloom Organics needed to scale their content marketing without hiring a full-time team. We developed an AI-driven content pipeline that generates blog post outlines, first drafts, and social media captions. Our expert copywriters then refined this AI-generated content to match EcoBloom's unique brand voice and optimize it for SEO. Data analysis helped identify high-performing keywords, leading to a 40% increase in organic traffic within three months."
              tags={['AI Content Generation', 'SEO Optimization', 'Copywriting', 'Data Analysis']}
            />
            <CaseStudyCard
              title="Streamlining Customer Support for 'Local Artisan Hub'"
              description="Local Artisan Hub, an e-commerce platform, faced overwhelming customer inquiries. We deployed an AI-powered FAQ chatbot capable of handling common questions about orders, shipping, and products. Leveraging our ICT and virtual assistance background, we mapped out typical customer journeys to ensure the chatbot provided accurate and helpful responses. The solution freed up 20 hours of customer service time per week, allowing staff to focus on complex issues."
              tags={['AI Automation', 'Customer Service', 'ICT Consulting', 'Virtual Assistance Insights']}
            />
            <CaseStudyCard
              title="Predictive Sales Analytics for 'Urban Fitness Studio'"
              description="Urban Fitness Studio wanted to better understand membership churn and predict peak seasons. We integrated an AI model to analyze their historical membership data, identifying patterns and predicting potential churners. Our front-end development skills were used to create an intuitive dashboard, visualizing these insights for easy understanding by the studio owner. This allowed them to proactively engage at-risk members and optimize their marketing campaigns, leading to a 15% reduction in churn."
              tags={['Data Analysis', 'Predictive Analytics', 'Front-End Development', 'Business Intelligence']}
            />
          </div>
        </div>
      </section>

      {/* Call to Action / Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-purple-700 to-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to Transform Your Business?</h2>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Let's discuss how custom AI automation can unlock new levels of efficiency and growth for your small business. We're excited to hear about your challenges and help you build intelligent solutions.
          </p>
          <a
            href="https://wa.me/254702415184?text=Hi%20AI%20Architect%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20AI%20automation%20services." // Updated with pre-filled text
            className="bg-white text-indigo-700 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-100 transition duration-300 transform hover:scale-105"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in Touch
          </a>
          <p className="mt-8 text-sm text-gray-200">
            You can also reach us directly:
            <br />
            Email: wairimusimon53@gmail.com
            <br />
            WhatsApp: +254702415184
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center rounded-t-lg">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} AI Architect. All rights reserved.</p>
          <p className="text-sm mt-2">Built with passion and intelligence.</p>
        </div>
      </footer>
    </div>
  );
};

// NavItem Component for reusability
const NavItem = ({ id, label, activeSection, onClick }) => (
  <a
    href={`#${id}`}
    onClick={(e) => { e.preventDefault(); onClick(id); }}
    className={`relative text-lg font-medium transition duration-300 ease-in-out ${
      activeSection === id ? 'text-indigo-600' : 'text-gray-700 hover:text-indigo-600'
    }`}
  >
    {label}
    {activeSection === id && (
      <span className="absolute bottom-0 left-1/2 w-8 h-1 bg-indigo-600 rounded-full transform -translate-x-1/2 translate-y-3"></span>
    )}
  </a>
);

// ServiceCard Component for reusability
const ServiceCard = ({ title, description, icon }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 transform transition duration-300 hover:scale-105 hover:shadow-xl flex flex-col items-center text-center">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-2xl font-semibold text-indigo-700 mb-4">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

// CaseStudyCard Component for reusability
const CaseStudyCard = ({ title, description, tags }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 transform transition duration-300 hover:scale-105 hover:shadow-xl">
    <h3 className="text-xl font-semibold text-indigo-700 mb-4">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <span key={index} className="bg-indigo-100 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

export default App;
