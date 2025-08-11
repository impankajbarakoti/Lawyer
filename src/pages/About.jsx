import React from "react";
import {
  Calculator,
  FileText,
  DollarSign,
  Check,
  ArrowRight,
} from "lucide-react";

function App() {
  const stats = [
    {
      icon: <Calculator className="w-8 h-8 text-purple-600" />,
      value: "98%",
      label: "Successful Client",
    },
    {
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      value: "1M+",
      label: "Tax Return Filed",
    },
    {
      icon: <DollarSign className="w-8 h-8 text-purple-600" />,
      value: "$50M",
      label: "Trade Value Filled",
    },
  ];

  const features = [
    "Range Of Services",
    "Professional Expertise",
    "Online Resources",
    "Client Success Stories",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Calculator className="w-8 h-8 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">TaxPro</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                Services
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                Contact
              </a>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Get Started
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image and Stats */}
          <div className="space-y-8">
            {/* Professional Image */}
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7821681/pexels-photo-7821681.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional tax consultant meeting with client"
                className="w-full rounded-2xl shadow-2xl object-cover h-96"
              />
              <div className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    About Us
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-purple-100 rounded-full">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 text-sm font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                <span>About Us</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Protect Your Assets And
                <span className="text-purple-600"> Minimize Tax Liability</span>
                <div className="inline-block ml-2">
                  <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed">
                Whether you're facing a tax audit, need assistance with tax
                compliance, or are looking for ways to maximize tax benefits.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Explore our website to learn more about our services and get to
                know our team of tax attorneys. When you're ready Lawyer.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center space-x-2 group">
                <span>About Us</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional Section */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Ready to Get Started?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Contact our team of experienced tax professionals today and
              discover how we can help protect your assets and minimize your tax
              liability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Schedule Consultation
              </button>
              <button className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Calculator className="w-6 h-6 text-purple-400" />
                <span className="text-xl font-bold">Lawyer</span>
              </div>
              <p className="text-gray-400">
                Professional tax services to protect your assets and minimize
                liability.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Tax Planning
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Tax Compliance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Audit Defense
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Business Tax
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Our Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>123 Business Ave</li>
                <li>City, State 12345</li>
                <li>(555) 123-4567</li>
                <li>info@taxpro.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Lawyer  . All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
