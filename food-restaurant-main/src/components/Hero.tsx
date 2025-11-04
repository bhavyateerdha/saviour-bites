import { Clock, MapPin, Phone } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-16 min-h-screen flex items-center bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Experience the
              <span className="text-orange-600 block">Flavor of Excellence</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover exquisite dishes crafted with passion, featuring fresh ingredients and authentic flavors that tell a story with every bite.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('menu')}
                className="px-8 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                View Menu
              </button>
              <button
                onClick={() => scrollToSection('booking')}
                className="px-8 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border-2 border-orange-600"
              >
                Book a Table
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <div className="flex items-center space-x-3">
                <Clock className="text-orange-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Open Daily</p>
                  <p className="text-sm text-gray-600">11AM - 11PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="text-orange-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Location</p>
                  <p className="text-sm text-gray-600">123 Food Street</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-orange-600 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Call Us</p>
                  <p className="text-sm text-gray-600">(555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Delicious restaurant food"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="bg-orange-100 rounded-full p-3">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">4.9/5</p>
                  <p className="text-sm text-gray-600">From 500+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
