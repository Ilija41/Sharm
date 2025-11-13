import { Award, Heart, Users } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Expert Team',
    description: 'Naši vešti stručnjaci u svaku uslugu unose dugogodišnje iskustvo i strast'
  },
  {
    icon: Heart,
    title: 'Premium Care',
    description: 'Koristimo samo najfinije proizvode i tehnike kako bismo osigurali izuzetne rezultate'
  },
  {
    icon: Users,
    title: 'Personalized Service',
    description: 'Svaki klijent dobija individualnu pažnju i prilagođene tretmane'
  }
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl mb-6 text-rose-900">Nešto o nama</h2>
            <p className="text-lg text-gray-600 mb-6">
              Frizersko-kozmetički salon Sarm je vaša vrhunska destinacija za lepotu i blagostanje. Posvećeni smo tome da izgledate i osećate se najbolje što možete.
            </p>
            <p className="text-lg text-gray-600 mb-8">
             Naš salon kombinuje moderne tehnike sa bezvremenskom elegancijom, nudeći kompletan asortiman usluga, od frizure i farbanja do šminke, nege noktiju i opuštajućih masaža.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                        <Icon className="w-6 h-6 text-rose-900" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-rose-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-48 bg-rose-100 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1712641970791-ea9a566c93bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMGVsZWdhbnR8ZW58MXx8fHwxNzYyOTM5Mjc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Salon"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 bg-rose-100 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwY29sb3IlMjBzYWxvbnxlbnwxfHx8fDE3NjI5MTA0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hair coloring"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 bg-rose-100 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1664549761426-6a1cb1032854?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjB3b21hbnxlbnwxfHx8fDE3NjI4NDcxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Beauty treatment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-48 bg-rose-100 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1759134155377-4207d89b39ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjI4NDk5ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Salon interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
