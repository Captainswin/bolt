import { Award, Clock, Heart, Users } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Experienced Professionals',
    description: 'Our skilled barbers have over 10 years of experience in men\'s grooming',
  },
  {
    icon: Clock,
    title: 'Quick Service',
    description: 'We value your time. Get premium service without long waits',
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We ensure every visit is memorable',
  },
  {
    icon: Users,
    title: 'Community Trust',
    description: 'Trusted by thousands in the neighborhood for quality and care',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About <span className="text-amber-600">Poltu Saloon</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                For over a decade, Poltu Saloon has been the go-to destination for men's grooming in our community.
                What started as a small neighborhood salon has grown into a trusted name, serving thousands of satisfied customers.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe in combining traditional barbering techniques with modern styling trends to give you the
                perfect look. Our commitment to quality, hygiene, and customer satisfaction sets us apart.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you need a quick trim or a complete makeover, our experienced team is here to make you
                look and feel your best.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg"
                  alt="Salon Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold">10+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
