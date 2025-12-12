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
    <main className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-linear-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Invoice Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Generate professional invoices quickly and easily. Select a template below to get started.
          </p>
        </div>
      </div>

      {/* Templates Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Templates</h2>
          <p className="text-gray-600">Choose a template to create your invoice</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => handleTemplateClick(template.path)}
              className="group cursor-pointer bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 p-8 transform hover:scale-105"
            >
              {/* Icon */}
              <div className="text-5xl mb-4">{template.icon}</div>
              
              {/* Template Name */}
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700">
                {template.name}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm mb-6">
                {template.description}
              </p>
              
              {/* CTA Arrow */}
              <div className="flex items-center text-gray-700 group-hover:text-gray-900 font-medium">
                <span>Get Started</span>
                <svg 
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✓ Professional Templates</li>
                <li>✓ Quick Generation</li>
                <li>✓ Easy to Use</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2025 Invoice Generator. All rights reserved.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
