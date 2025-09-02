import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white">Million Properties</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Your trusted partner in finding the perfect property. We specialize in premium real estate 
              solutions with personalized service and expert guidance throughout your journey.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@millionproperties.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Buy Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sell Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Rent Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Management</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Investment Advisory</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>123 Real Estate Ave, Property City, PC 12345</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Follow us:</span>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-400 rounded-full flex items-center justify-center transition-colors">
                  <Twitter className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4 text-gray-300" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4 text-gray-300" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-4 pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-500">
              © 2025 Million Properties. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
} 