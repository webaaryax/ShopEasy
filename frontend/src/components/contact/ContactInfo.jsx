import React from "react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

const ContactInfo = () => {
  const items = [
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      value: "support@shopeasy.com",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      value: "+91 98765 43210",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Address",
      value: "Jaipur, Rajasthan, India",
    },
    {
      icon: <Clock3 className="h-5 w-5" />,
      title: "Working Hours",
      value: "Mon - Sat, 9 AM to 7 PM",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
      <p className="mt-2 text-sm text-gray-500">
        Reach out through any of the following channels.
      </p>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
          >
            <div className="rounded-2xl bg-white p-3 text-gray-700 shadow-sm">
              {item.icon}
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;