import React from 'react'
import { Code } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Code className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">CodeCraft Solutions</span>
              </div>
              <p className="text-gray-400">
                Building innovative software solutions for businesses worldwide.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition">Web Development</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Mobile Development</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Cloud Solutions</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Consulting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Portfolio</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: hello@codecraft.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Tech Street</li>
                <li>San Francisco, CA 94105</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 CodeCraft Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
   
  )
}
