'use client'
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  
  const templates = [
    {
      id: 'synnex',
      name: 'Synnex Template',
      description: 'Professional Synnex invoice template with all standard fields',
      icon: '📄',
      path: '/templateForm'
    },
    // Add more templates here in the future
    // {
    //   id: 'custom',
    //   name: 'Custom Template',
    //   description: 'Create a custom invoice template',
    //   icon: '✏️',
    //   path: '/customTemplate'
    // }
  ];

  const handleTemplateClick = (path) => {
    router.push(path);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Invoice Generator
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Generate professional invoices quickly and easily. Select a template below to get started.
            </p>
          </div>
        </div>
      </div>

      {/* Templates Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Available Templates</h2>
          <p className="text-gray-600 text-lg">Choose a template to create your invoice</p>
        </div>

        {/* Template Tabs - Capsule/Square Style */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => handleTemplateClick(template.path)}
              className="group relative px-8 py-4 bg-white border-2 border-gray-300 rounded-full shadow-md hover:shadow-xl hover:border-blue-500 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{template.icon}</span>
                <span className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {template.name}
                </span>
                <svg 
                  className="w-5 h-5 text-gray-500 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              {/* Hover tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                {template.description}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                  <div className="w-2 h-2 bg-gray-900 rotate-45"></div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Alternative Square Tabs Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => handleTemplateClick(template.path)}
              className="group cursor-pointer bg-white border-2 border-gray-200 rounded-2xl shadow-lg hover:shadow-2xl hover:border-blue-500 transition-all duration-300 p-8 transform hover:scale-[1.02] hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                <span className="text-3xl">{template.icon}</span>
              </div>
              
              {/* Template Name Badge */}
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 font-bold rounded-lg text-sm uppercase tracking-wide group-hover:bg-blue-200 transition-colors">
                  {template.id}
                </span>
              </div>
              
              {/* Template Name */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {template.name}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {template.description}
              </p>
              
              {/* CTA Arrow */}
              <div className="flex items-center text-blue-600 group-hover:text-blue-700 font-semibold">
                <span>Get Started</span>
                <svg 
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gradient-to-b from-gray-50 to-gray-100 border-t-2 border-gray-200 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-6 flex items-center justify-center md:justify-start">
                <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white mr-2 text-sm">✓</span>
                Features
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center justify-center md:justify-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Professional Templates
                </li>
                <li className="flex items-center justify-center md:justify-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Quick Generation
                </li>
                <li className="flex items-center justify-center md:justify-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Easy to Use
                </li>
              </ul>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-6 flex items-center justify-center md:justify-start">
                <span className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white mr-2 text-sm">ℹ</span>
                Support
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Documentation</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact Us</li>
              </ul>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-6 flex items-center justify-center md:justify-start">
                <span className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white mr-2 text-sm">⚖</span>
                Legal
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t-2 border-gray-300 mt-12 pt-8 text-center">
            <p className="text-gray-600 font-medium">&copy; 2025 Invoice Generator. All rights reserved.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
