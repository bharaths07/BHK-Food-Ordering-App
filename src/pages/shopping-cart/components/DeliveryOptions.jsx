import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DeliveryOptions = ({ onSelectSlot, selectedSlot }) => {
  const [selectedAddress, setSelectedAddress] = useState('home');

  const deliverySlots = [
    {
      id: 'slot1',
      time: '12:00 PM - 1:00 PM',
      label: 'Lunch Time',
      available: true,
      estimatedTime: '45-55 mins'
    },
    {
      id: 'slot2',
      time: '1:00 PM - 2:00 PM',
      label: 'Afternoon',
      available: true,
      estimatedTime: '50-60 mins'
    },
    {
      id: 'slot3',
      time: '7:00 PM - 8:00 PM',
      label: 'Dinner Time',
      available: true,
      estimatedTime: '40-50 mins',
      popular: true
    },
    {
      id: 'slot4',
      time: '8:00 PM - 9:00 PM',
      label: 'Late Dinner',
      available: false,
      estimatedTime: 'Not available'
    }
  ];

  const savedAddresses = [
    {
      id: 'home',
      type: 'Home',
      icon: 'Home',
      address: '123, MG Road, Koramangala, Bangalore - 560034',
      distance: '2.5 km'
    },
    {
      id: 'work',
      type: 'Work',
      icon: 'Briefcase',
      address: '456, Outer Ring Road, Marathahalli, Bangalore - 560037',
      distance: '5.8 km'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
        <Icon name="MapPin" size={20} />
        Delivery Details
      </h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Delivery Address
          </h3>
          <div className="space-y-2">
            {savedAddresses?.map((address) => (
              <div
                key={address?.id}
                onClick={() => setSelectedAddress(address?.id)}
                className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedAddress === address?.id
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      selectedAddress === address?.id
                        ? 'border-primary' :'border-border'
                    }`}
                  >
                    {selectedAddress === address?.id && (
                      <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon name={address?.icon} size={16} className="text-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        {address?.type}
                      </span>
                      <span className="text-xs text-muted-foreground caption">
                        ({address?.distance})
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {address?.address}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-3 flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors duration-200">
            <Icon name="Plus" size={16} />
            Add New Address
          </button>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Delivery Time Slot
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {deliverySlots?.map((slot) => (
              <div
                key={slot?.id}
                onClick={() => slot?.available && onSelectSlot(slot?.id)}
                className={`p-3 border rounded-lg transition-all duration-200 ${
                  !slot?.available
                    ? 'opacity-50 cursor-not-allowed bg-muted'
                    : selectedSlot === slot?.id
                    ? 'border-primary bg-primary/5 cursor-pointer' :'border-border hover:border-primary/50 cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-2">
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      selectedSlot === slot?.id && slot?.available
                        ? 'border-primary' :'border-border'
                    }`}
                  >
                    {selectedSlot === slot?.id && slot?.available && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {slot?.time}
                      </span>
                      {slot?.popular && (
                        <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded caption">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground caption">
                      {slot?.label}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Icon name="Clock" size={12} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground caption">
                        {slot?.estimatedTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryOptions;