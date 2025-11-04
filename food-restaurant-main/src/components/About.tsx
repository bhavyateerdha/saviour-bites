import { Award, Heart, Users, Phone, Mail, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Chef preparing food"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg mt-8">
                <img
                  src="https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Restaurant interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg -mt-8">
                <img
                  src="https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Plated dish"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fresh ingredients"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded in 2015, Savory Bites has been serving authentic, delicious cuisine with a modern twist. Our passion for quality ingredients and culinary excellence has made us a beloved destination for food enthusiasts.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every dish is crafted with care by our talented chefs, using locally-sourced ingredients and time-honored techniques combined with innovative flavors.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-white rounded-lg p-4 shadow-lg mb-3">
                  <Award className="text-orange-600 mx-auto" size={32} />
                </div>
                <p className="font-semibold text-gray-900">Award Winning</p>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-4 shadow-lg mb-3">
                  <Heart className="text-orange-600 mx-auto" size={32} />
                </div>
                <p className="font-semibold text-gray-900">Made with Love</p>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-4 shadow-lg mb-3">
                  <Users className="text-orange-600 mx-auto" size={32} />
                </div>
                <p className="font-semibold text-gray-900">Community Focused</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Visit Us Today
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                <MapPin className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                <p className="text-gray-600">
                  123 Food Street<br />
                  Culinary District<br />
                  City, State 12345
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                <Phone className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Contact</h4>
                <p className="text-gray-600">
                  Phone: (555) 123-4567<br />
                  Fax: (555) 123-4568
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 rounded-lg p-3 flex-shrink-0">
                <Mail className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                <p className="text-gray-600">
                  info@savorybites.com<br />
                  reservations@savorybites.com
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t">
            <h4 className="font-semibold text-gray-900 mb-4 text-center">Hours of Operation</h4>
            <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="flex justify-between">
                <span className="text-gray-600">Monday - Thursday:</span>
                <span className="font-semibold text-gray-900">11:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Friday - Saturday:</span>
                <span className="font-semibold text-gray-900">11:00 AM - 11:00 PM</span>
              </div>
              <div className="flex justify-between md:col-span-2 justify-center">
                <span className="text-gray-600">Sunday:</span>
                <span className="font-semibold text-gray-900">12:00 PM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
