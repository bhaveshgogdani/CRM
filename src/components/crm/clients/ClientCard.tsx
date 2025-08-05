'use client';

import { Phone, Mail, Star, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Client } from '@/types/client';

interface ClientCardProps {
  client?: Client;
}

export default function ClientCard({ client }: ClientCardProps) {
  // Mock data for now - in real app this would come from props
  const mockClient: Client = {
    id: '1',
    name: 'Anna Cohen',
    email: 'anna.cohen@gmail.com',
    phone: '+972 52-123-4567',
    isVip: true,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const displayClient = client || mockClient;

  return (
    <div className="bg-white rounded-lg p-6 mb-6 border-gray-200 shadow-sm">
      <div className="flex items-start space-x-4 cstom_profile_details_class_css" style={{borderRadius: '10px'}}>
        {/* Profile Picture */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center custom_profile_picture_icon_class_css">
            <User className="w-8 h-8 text-gray-600" />
          </div>
        </div>

        {/* Client Info */}
        <div className="flex-1 custom_profile_details_class_css">
          <div className="flex items-center space-x-3 mb-3">
            <h2 className="text-2xl font-bold text-gray-900">{displayClient.name}</h2>
            {displayClient.isVip && (
              <div className="flex items-center space-x-1 custom_profile_details_class_css_star">
                <Star className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-orange-500 font-medium custom_profile_details_class_css_span">VIP Client</span>
              </div>
            )}
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700">{displayClient.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700 custom_profile_details_class_css_mail">{displayClient.email}</span>
              <Button variant="primary" size="sm" className="custom_profile_details_class_css_button">Send Email</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 