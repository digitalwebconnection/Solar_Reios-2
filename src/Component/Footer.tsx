import { motion } from "framer-motion";
import {
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ChevronRight,
  Facebook,
} from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
    { icon: <Twitter size={18} />, href: "#", label: "Twitter" },
    { icon: <Instagram size={18} />, href: "#", label: "Instagram" },
    { icon: <Facebook size={18} />, href: "#", label: "Facebook" },
  ];

  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about-us" },
        { name: "Projects", path: "/projects" },
        { name: "Services", path: "/services" },
        { name: "Careers", path: "/careers" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blogs", path: "/blogs" },
        { name: "Contact Us", path: "/contact-us" },
        { name: "Privacy Policy", path: "/privacy-policy" },
        { name: "Terms of Service", path: "/terms-of-service" },
      ],
    },
  ];

  return (
    <footer className="bg-[#0a0f14] pt-14 pb-12 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-[#f6b643]/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      
      <div className="max-w-7xl mx-auto px-0 relative z-10">
        
        {/* Top Section: CTA / Newsletter Hook */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-6 border-b border-white/10 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to power your <span className="text-[#f6b643]">future?</span>
            </h2>
            <p className="text-gray-400 max-w-md">
              Join the green revolution today. Let's build a sustainable tomorrow together.
            </p>
          </div>
          <div className="flex items-center lg:justify-end">
            <motion.a
              href="/contact-us"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-[#f6b643]"
            >
              Get Started Now
              <ArrowUpRight className="group-hover:rotate-45 transition-transform" />
            </motion.a>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-6">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <img src={logo} alt="Solar Reios" className="h-30 w-auto mb-6" />
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Leading the way in sustainable energy solutions. We provide cutting-edge solar and powerpark infrastructure for a cleaner planet.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 hover:text-[#f6b643] hover:border-[#f6b643]/50 hover:bg-[#f6b643]/5 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section) => (
            <div key={section.title} className="lg:col-span-2">
              <h4 className="text-white font-bold mb-8 uppercase tracking-wider text-sm">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.path}
                      className="text-gray-400 hover:text-white transition-colors flex items-center group text-sm"
                    >
                      <ChevronRight size={14} className="mr-1 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#f6b643]" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="lg:col-span-4 lg:pl-0">
            <h4 className="text-white font-bold mb-8 uppercase tracking-wider text-sm">
              Headquarters
            </h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#f6b643]/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#f6b643]" />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Nagpur, Maharashtra, India<br />Energy Park, Sector 4, 440001
                </p>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#f6b643]/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#f6b643]" />
                </div>
                <a href="tel:+917447401177" className="text-gray-400 hover:text-white transition-colors text-sm self-center">
                  +91 74474 01177
                </a>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#f6b643]/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-[#f6b643]" />
                </div>
                <a href="mailto:info@solarreios.com" className="text-gray-400 hover:text-white transition-colors text-sm self-center">
                  info@solarreios.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs">
            © {currentYear} Solar Reios LLP. Engineered for a better planet.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs">Sitemap</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs">Cookie Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors text-xs">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;