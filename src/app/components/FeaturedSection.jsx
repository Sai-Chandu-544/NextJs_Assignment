import React from 'react'
import { Code, Smartphone, Cloud,  Star, Check } from 'lucide-react';

export const FeaturedSection = () => {
  return (
   <section id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive software development solutions for modern businesses</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 hover:shadow-xl transition">
              <div className="bg-blue-600 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Code className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Web Development</h3>
              <p className="text-gray-600 mb-4">
                Build responsive, high-performance web applications using the latest technologies like React, Next.js, and Node.js.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  Custom web applications
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  E-commerce platforms
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  Progressive web apps
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-xl bg-gradient-to-br from-purple-50 to-white border border-purple-100 hover:shadow-xl transition">
              <div className="bg-purple-600 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Smartphone className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mobile Development</h3>
              <p className="text-gray-600 mb-4">
                Create native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  Native iOS & Android apps
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  React Native development
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  App maintenance & support
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-xl bg-gradient-to-br from-green-50 to-white border border-green-100 hover:shadow-xl transition">
              <div className="bg-green-600 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Cloud className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Cloud Solutions</h3>
              <p className="text-gray-600 mb-4">
                Deploy and scale your applications with robust cloud infrastructure using AWS, Azure, and Google Cloud Platform.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  Cloud migration services
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  DevOps & CI/CD pipelines
                </li>
                <li className="flex items-center text-gray-700">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  Infrastructure management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
  )
}
