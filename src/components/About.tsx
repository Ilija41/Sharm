import { Award, Heart, Users } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Stručan tim',
    description: 'Naši vešti stručnjaci u svaku uslugu unose dugogodišnje iskustvo i strast'
  },
  {
    icon: Heart,
    title: 'Premium nega',
    description: 'Koristimo samo najfinije proizvode i tehnike kako bismo osigurali izuzetne rezultate'
  },
  {
    icon: Users,
    title: 'Personalizovana usluga',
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
              Frizersko-kozmetički salon Šarm u Petrovcu na Mlavi je vaša vrhunska destinacija za lepotu i blagostanje. Posvećeni smo tome da izgledate i osećate se najbolje što možete.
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
                  src="/slika1.png"
                  alt="Salon Šarm Petrovac na Mlavi - frizerske usluge"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 bg-rose-100 rounded-lg overflow-hidden">
                <img
                  src="/slika2.png"
                  alt="Kozmetički salon Šarm - profesionalna nega lepote"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 bg-rose-100 rounded-lg overflow-hidden">
                <img
                  src="/slika3.png"
                  alt="Šarm salon - moderni tretmani za kosu i lepotu"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-48 bg-rose-100 rounded-lg overflow-hidden">
                <img
                  src="/slika4.png"
                  alt="Frizerski salon Šarm Petrovac - enterijer i atmosfera"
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
