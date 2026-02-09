import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-rose-900">Kontaktirajte nas</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Kontaktirajte nas da biste zakazali termin ili za bilo kakva pitanja
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div>
            <div className="space-y-6 mb-8">
              {/* Location */}
              <button
                onClick={() => {
                  window.open('https://maps.google.com/maps?q=Veljka+Dugosevica+32+Petrovac+na+Mlavi+12300', '_blank');
                }}
                className="w-full text-left flex items-start gap-4 hover:opacity-75 transition-opacity"
              >
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer">
                  <MapPin className="w-6 h-6 text-rose-900" />
                </div>
                <div>
                  <h4 className="mb-1">Lokacija</h4>
                  <p className="text-gray-600">Veljka Dugoševića 32, Petrovac na Mlavi 12300 </p>
                </div>
              </button>

              {/* Phone */}
              <button
                onClick={() => {
                  window.location.href = 'tel:+381621500625';
                }}
                className="w-full text-left flex items-start gap-4 hover:opacity-75 transition-opacity"
              >
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer">
                  <Phone className="w-6 h-6 text-rose-900" />
                </div>
                <div>
                  <h4 className="mb-1">Telefon</h4>
                  <p className="text-gray-600">+381 62 1500 625</p>
                </div>
              </button>

              {/* Email */}
              <button
                onClick={() => {
                  window.location.href = 'mailto:sharm@gmail.com';
                }}
                className="w-full text-left flex items-start gap-4 hover:opacity-75 transition-opacity"
              >
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer">
                  <Mail className="w-6 h-6 text-rose-900" />
                </div>
                <div>
                  <h4 className="mb-1">Email</h4>
                  <p className="text-gray-600">sharm@gmail.com</p>
                </div>
              </button>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-rose-900" />
                </div>
                <div>
                  <h4 className="mb-1">Radno vreme</h4>
                  <p className="text-gray-600">Pon - Uto: 8:00 - 19:00 </p>
                  <p className="text-gray-600">Čet - Pet: 8:00 - 19:00 </p>
                  <p className="text-gray-600">Sre: 8:00 - 14:00 </p>
                  <p className="text-gray-600">Sub: 8:00 - 19:00 </p>
                  <p className="text-gray-600">Ned: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
