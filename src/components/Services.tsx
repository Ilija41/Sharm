import { Scissors, Sparkles, Hand, Droplet, Footprints, Flower } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const services = [
  {
    title: 'Stilizovanje kose',
    description: 'Bilo da želiš savršeno isfeniranu kosu, lagane talase ili elegantnu svečanu frizuru, naši frizeri su tu da tvoj izgled podignu na viši nivo. U ponudi su minival, feniranje, šišanje, pranje, uvijanje, kao i frizure za sve prilike. Nudimo i satiranje, balijaž i sve vrste koloristike – od klasičnog farbanja do modernih tehnika koje donose prirodan prelaz i sjaj.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1712481846921-d5df6dc4abfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwc3R5bGluZyUyMHdvbWFufGVufDF8fHx8MTc2MjkzOTI3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: ' Šminkanje',
    description: 'Zablistaj u svakoj prilici uz profesionalno šminkanje i svečane frizure u našem salonu ili na terenu. Nudimo kompletne beauty usluge za venčanja, proslave i sve specijalne događaje. Naš tim koristi kvalitetne proizvode i moderne tehnike kako bi tvoj izgled bio postojan, elegantan i savršeno usklađen sa tvojim stilom.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1698181842119-a5283dea1440?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWtldXAlMjBhcnRpc3QlMjBiZWF1dHl8ZW58MXx8fHwxNzYyODkwNDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Manikir',
    description: 'U našem salonu pružamo profesionalne manikir usluge – od gela na prirodnim noktima do nadogradnje za savršen oblik i trajni sjaj. Bilo da voliš prirodan izgled ili efektne dizajne, naši tehničari koriste kvalitetne materijale i precizne tehnike kako bi tvoji nokti uvek izgledali uredno, negovano i moderno.',
    icon: Hand,
    image: 'https://images.unsplash.com/photo-1613457492120-4fcfbb7c3a5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWlsJTIwc2Fsb24lMjBtYW5pY3VyZXxlbnwxfHx8fDE3NjI4NTc2MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Keratin Tretmani',
    description: 'Uživaj u svilenkasto glatkoj, zdravoj i sjajnoj kosi uz naš Keratin Čoko Koko tretman — kombinaciju keratina i prirodnih kokosovih i kakao ekstrakata. Ovaj luksuzni tretman dubinski obnavlja oštećenu kosu, smanjuje lomljenje i neželjeni volumen, a pri tome zadržava prirodan izgled i mekoću u trajanju do 6 meseci.',
    icon: Droplet,
    image: 'https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3NjI4NjA3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Pedikir',
    description: 'Uživaj u savršeno negovanim stopalima uz klasični i medicinski pedikir. Pružamo stručnu negu kod problema kao što su kurije oko i urasli nokti, uz korišćenje sigurnih i efikasnih tehnika. Naš tim obezbeđuje potpunu udobnost, mekoću i zdrav izgled tvojih stopala nakon svakog tretmana.',
    icon: Footprints,
    image: 'https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3NjI4NjA3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Relax masaze',
    description: 'Opusti telo i um uz naše relax masaže koje oslobađaju napetost i vraćaju energiju. Kroz nežne pokrete i pažljivo odabrane tehnike, pomažemo da se oslobodiš stresa i napetosti mišića. Idealno za trenutke odmora, ravnoteže i potpunog užitka.',
    icon: Flower,
    image: 'https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3NjI4NjA3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-rose-900">Naše usluge</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Otkrijte naš sveobuhvatni asortiman usluga lepote i velnesa prilagođenih vašim potrebama
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-rose-900" />
                    </div>
                    <h3 className="text-2xl text-rose-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
