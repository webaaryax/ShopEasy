import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  const footerLinks = {
    shop: [
      { label: "Home", path: "/" },
      { label: "Products", path: "/products" },
      { label: "My Orders", path: "/my-orders" },
      ],
    company: [
      { label: "About Us", path: "/about" },
      { label: "Contact Us", path: "/contact" },
      { label: "FAQ", path: "/faq" },
    ],
    policy: [
      { label: "Privacy Policy", path: "/privacy-policy" },
      { label: "Shipping Policy", path: "/shipping-policy" },
      { label: "Return Policy", path: "/return-policy" },
      { label: "Refund Policy", path: "/refund-policy" },
      { label: "Terms & Conditions", path: "/terms-and-conditions" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="mt-20 bg-gray-950 text-white">
      {/* Top Section */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
          
          {/* Brand */}
          <div className="lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="rounded-xl bg-blue-600 px-3 py-1.5 text-lg font-extrabold text-white shadow-lg">
                Shop
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Easy
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-gray-400">
              Discover premium products with a seamless shopping experience.
              Quality, trust, and style — everything you need in one place.
            </p>

            <div className="mt-6 space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-blue-400" />
                <span>Jaipur, Rajasthan, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                <span>support@shopeasy.com</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold text-white">Shop</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-white">Company</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy (NEW) */}
          <div>
            <h3 className="text-lg font-semibold text-white">Policy</h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.policy.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-gray-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} ShopEasy. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-4">
          <Link to="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/refund-policy" className="hover:text-white">
            Refund Policy
          </Link>
          <Link to="/return-policy" className="hover:text-white">
            Return Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;