import React from 'react';
import './Pricing.css';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <div className="bg-[#eaf7f6] py-20"> {/* ADI LIGHT GREEN BG */}
      <section className="max-w-6xl mx-auto px-6 text-center">
        
        <div className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
          Pricing Plans
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Choose the right <span className="italic font-normal text-teal-600">plan for you</span>
        </h2>
        
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          Start free. Upgrade anytime. No credit card required.
        </p>

        {/* 3 BOXES VARUSAGA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">

          {/* Box 1: Starter */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg text-left flex-col">
            <h3 className="text-xl font-bold text-gray-900">Starter</h3>
            <p className="text-sm text-gray-600 mb-6">Perfect for freelancers</p>
            <p className="text-4xl font-extrabold text-gray-900 mb-6">$0<span className="text-lg font-normal text-gray-600">/mo</span></p>
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-full mb-8 transition">
              Get Started
            </button>
            <ul className="space-y-3 flex-1">
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> 1 User</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> 3 Projects</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> Community Support</li>
            </ul>
          </div>

          {/* Box 2: Pro - Highlight */}
          <div className="bg-gray-900 text-white p-8 rounded-2xl border-4 border-teal-600 text-left relative scale-105 shadow-2xl flex flex-col">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <h3 className="text-xl font-bold">Pro</h3>
            <p className="text-sm opacity-80 mb-6">Best for small teams</p>
            <p className="text-4xl font-extrabold mb-6">$29<span className="text-lg font-normal opacity-80">/mo</span></p>
            <button className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-full mb-8 transition">
              Start 14-Day Trial
            </button>
            <ul className="space-y-3 flex-1">
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-400 mr-2" /> 10 Users</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-400 mr-2" /> Unlimited Projects</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-400 mr-2" /> Advanced Analytics</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-400 mr-2" /> Priority Support</li>
            </ul>
          </div>

          {/* Box 3: Enterprise */}
          <div className="bg-white p-8 rounded-2xl border shadow-lg text-left flex flex-col">
            <h3 className="text-xl font-bold text-gray-900">Enterprise</h3>
            <p className="text-sm text-gray-600 mb-6">For large companies</p>
            <p className="text-4xl font-extrabold text-gray-900 mb-6">Custom</p>
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-full mb-8 transition">
              Contact Us
            </button>
            <ul className="space-y-3 flex-1">
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> Unlimited Users</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> Dedicated Manager</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> Custom Integrations</li>
              <li className="flex items-center text-sm"><Check className="w-4 h-4 text-teal-600 mr-2" /> 24/7 Support</li>
            </ul>
          </div>

        </div>
      </section>
    </div>
  )
}