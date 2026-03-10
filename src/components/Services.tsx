import { Scissors, Sparkles, Waves, Shirt, User, Droplet } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Haircut',
    price: '₹150',
    description: 'Classic and modern haircuts tailored to your style',
    popular: true,
  },
  {
    icon: Sparkles,
    title: 'Hair Styling',
    price: '₹200',
    description: 'Professional styling for special occasions',
    popular: false,
  },
  {
    icon: Waves,
    title: 'Beard Trim & Shave',
    price: '₹100',
    description: 'Clean shaves and beard trimming with hot towel',
    popular: true,
  },
  {
    icon: Droplet,
    title: 'Hair Spa',
    price: '₹300',
    description: 'Deep conditioning and relaxing hair treatment',
    popular: false,
  },
  {
    icon: User,
    title: 'Facial',
    price: '₹250',
    description: 'Refreshing facial for glowing skin',
    popular: false,
  },
  {
    icon: Shirt,
    title: 'Complete Grooming',
    price: '₹500',
    description: 'Haircut + Beard + Facial combo package',
    popular: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Premium grooming services at affordable prices for the modern gentleman
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 relative group"
              >
                {service.popular && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                  <Icon className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <div className="text-3xl font-bold text-amber-600 mb-4">{service.price}</div>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Special Offers</h3>
            <p className="text-lg mb-6">
              Visit us on weekdays before 12 PM and get <span className="font-bold text-3xl">20% OFF</span> on all services!
            </p>
            <p className="text-sm opacity-90">*Terms and conditions apply</p>
          </div>
        </div>
      </div>
    </section>
  );
}
