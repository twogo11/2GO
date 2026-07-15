"use client";
import React from 'react';
import {
  Mail,
  MapPin,
  Phone,
  ChevronRight,
  Heart,
  Truck,
  BadgeCheck,
  Headphones,
} from 'lucide-react';

const footerLinks = {
  shop: [
    { name: "Chroma Wird Buds", href: "/chromabuds" },
    { name: "Wireless Speakers", href: "#" },
    { name: "Accessories", href: "#" },
    { name: "New Arrivals", href: "#" },
    { name: "Best Sellers", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Shipping & Delivery", href: "#" },
    { name: "Returns & Warranty", href: "#" },
    { name: "Order Tracking", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "FAQs", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
    { name: "Sustainability", href: "#" },
    { name: "Affiliate Program", href: "#" },
  ],
};

// Simple SVG social icons (lucide-react doesn't include brand icons)
interface SocialIconProps {
  size?: number;
  strokeWidth?: number;
}

const SocialFacebook = ({ size = 16, strokeWidth = 1.5 }: SocialIconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const SocialInstagram = ({ size = 16, strokeWidth = 1.5 }: SocialIconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const SocialTwitter = ({ size = 16, strokeWidth = 1.5 }: SocialIconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const SocialYoutube = ({ size = 16, strokeWidth = 1.5 }: SocialIconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const socialLinks = [
  { icon: SocialFacebook, href: "#", label: "Facebook" },
  { icon: SocialInstagram, href: "#", label: "Instagram" },
  { icon: SocialTwitter, href: "#", label: "Twitter" },
  { icon: SocialYoutube, href: "#", label: "YouTube" },
];

const companyInfo = [
  { icon: Headphones, text: "24/7 Support" },
  { icon: Truck, text: "Free Shipping Over $50" },
  { icon: BadgeCheck, text: "2-Year Warranty" },
  { icon: Heart, text: "10,000+ Happy Customers" },
];

export function Footer() {
  const [email, setEmail] = React.useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#121212] text-gray-300 select-none font-sans">
      {/* Promise Badges */}
      <div className="border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {companyInfo.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 justify-center md:justify-start py-2"
                >
                  <div className="p-2 rounded-full bg-neutral-800/60">
                    <Icon size={18} className="text-gray-400" />
                  </div>
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-gray-400">
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand & Newsletter (2 cols wide) */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img
                src="https://res.cloudinary.com/do7jyitxi/image/upload/v1784022404/IMG_20260714_174559_hqznul.png"
                alt="2GO"
                className="w-[80px] md:w-[120px] h-auto object-contain brightness-0 invert opacity-90"
              />
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-md">
              Premium audio gear for the modern explorer. At 2GO, we engineer
              products that withstand the elements while delivering
              uncompromising sound quality. Built for adventure, designed for
              life.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mb-8">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    className="p-2 rounded-full border border-neutral-700 text-gray-500 hover:text-white hover:border-white transition-all duration-300 hover:scale-110"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-bold text-gray-200 uppercase tracking-widest mb-3">
                Join the Newsletter
              </h4>
              <p className="text-xs text-gray-500 mb-3">
                Subscribe for exclusive deals, new drops & early access.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-neutral-800/60 border border-neutral-700 text-gray-300 text-sm rounded-lg pl-10 pr-3 py-2.5 outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-600 transition-all placeholder:text-gray-600"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Link Columns */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-white transition-colors duration-200 group"
                  >
                    <ChevronRight
                      size={12}
                      className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
                    />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={14} className="shrink-0" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone size={14} className="shrink-0" />
                <span>+1 (800) 555-2GO</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-gray-600 flex-wrap justify-center">
            <span>&copy; {new Date().getFullYear()} 2GO. All rights reserved.</span>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center gap-3 text-gray-600">
            <span className="text-[10px] font-semibold uppercase tracking-wider">
              We Accept
            </span>
            <div className="flex items-center gap-2">
              <div className="px-2.5 py-1 bg-neutral-800 rounded text-[10px] font-bold text-gray-500 border border-neutral-700">
                VISA
              </div>
              <div className="px-2.5 py-1 bg-neutral-800 rounded text-[10px] font-bold text-gray-500 border border-neutral-700">
                MC
              </div>
              <div className="px-2.5 py-1 bg-neutral-800 rounded text-[10px] font-bold text-gray-500 border border-neutral-700">
                AMEX
              </div>
              <div className="px-2.5 py-1 bg-neutral-800 rounded text-[10px] font-bold text-gray-500 border border-neutral-700">
                PP
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}