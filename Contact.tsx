import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="max-w-mobile-lg mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6">
          <p className="text-gray-600">
            Have questions or suggestions? We'd love to hear from you. Reach out to us through any of the channels below.
          </p>

          <div className="space-y-4">
            <a 
              href="mailto:mailvector48@gmail.com" 
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Email Us</p>
                <p className="text-gray-900 font-semibold">mailvector48@gmail.com</p>
              </div>
            </a>

            <a 
              href="tel:+233531443451" 
              className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Call Us</p>
                <p className="text-gray-900 font-semibold">+233 531 443 451</p>
              </div>
            </a>

            <a 
              href="tel:+233594559088" 
              className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">WhatsApp / Call</p>
                <p className="text-gray-900 font-semibold">+233 594 559 088</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
