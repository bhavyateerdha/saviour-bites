import { useEffect, useState } from 'react';
import { supabase, Special } from '../lib/supabase';
import { Sparkles, Calendar } from 'lucide-react';

export default function Specials() {
  const [specials, setSpecials] = useState<Special[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSpecials();
  }, []);

  const fetchSpecials = async () => {
    try {
      const { data } = await supabase
        .from('specials')
        .select('*')
        .eq('is_active', true)
        .gte('valid_until', new Date().toISOString())
        .order('created_at', { ascending: false });

      if (data) setSpecials(data);
    } catch (error) {
      console.error('Error fetching specials:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <section id="specials" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
          </div>
        </div>
      </section>
    );
  }

  if (specials.length === 0) {
    return null;
  }

  return (
    <section id="specials" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Sparkles className="text-orange-600" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Special Offers
            </h2>
            <Sparkles className="text-orange-600" size={32} />
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't miss out on our exclusive deals and limited-time promotions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specials.map(special => (
            <div
              key={special.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <Sparkles size={28} />
                  {special.discount_percentage > 0 && (
                    <span className="bg-white text-orange-600 px-4 py-2 rounded-full font-bold text-lg">
                      {special.discount_percentage}% OFF
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2">{special.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">{special.description}</p>
                <div className="flex items-center text-sm text-gray-500 border-t pt-4">
                  <Calendar size={16} className="mr-2" />
                  <span>Valid until {formatDate(special.valid_until)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
