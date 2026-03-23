export default function App() {
  const services = [
    {
      title: 'Rénovation intérieure',
      text: 'Peinture, placo, revêtements… je réalise vos travaux avec soin pour améliorer votre confort et l’esthétique de votre logement.',
    },
    {
      title: 'Rénovation extérieure',
      text: 'Remise en état, petits et gros travaux extérieurs pour entretenir et valoriser votre maison.',
    },
    {
      title: 'Espaces verts',
      text: 'Tonte, taille, entretien et aménagement pour un extérieur propre, agréable et facile à vivre.',
    },
  ];

  const pointsForts = [
    'Devis rapide',
    'Travail soigné',
    'Un seul interlocuteur',
    'Intervention à domicile',
  ];

  const galerie = [
    'Photo chantier 1',
    'Photo chantier 2',
    'Photo chantier 3',
    'Photo chantier 4',
    'Photo chantier 5',
    'Photo chantier 6',
  ];

  const avis = [
    '“Très bon travail à la maison, tout a été fait proprement. Je recommande.”',
    '“Personne sérieuse, à l’écoute, avec un résultat nickel.”',
    '“Travaux réalisés rapidement avec un rendu très propre.”',
  ];

  return (
    <div className="min-h-screen bg-[#0f0f10] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0f0f10]/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold tracking-[0.08em] uppercase">Lombard Multiservice</p>
            <p className="text-sm text-white/60">Rénovation • Espaces verts • Travaux</p>
          </div>
          <a
            href="#contact"
            className="hidden md:inline-flex rounded-2xl bg-[#c9a35f] text-black px-5 py-2.5 font-semibold"
          >
            Devis gratuit
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1b1b1d] via-[#0f0f10] to-[#151515]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <p className="inline-flex rounded-full border border-[#c9a35f]/40 bg-[#c9a35f]/10 px-4 py-1 text-sm uppercase tracking-[0.18em] text-[#e7c98d]">
            Travaux pour particuliers
          </p>
          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight max-w-4xl">
            Améliorez votre maison avec un travail propre et sérieux
          </h1>
          <p className="mt-7 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
            Basé à Saint-Quentin (02100), Lombard Multiservice vous accompagne pour tous vos travaux de rénovation et
            d’entretien extérieur. Intervention rapide, travail soigné et résultat propre.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {pointsForts.map((point) => (
              <div
                key={point}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
              >
                {point}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-2xl bg-[#c9a35f] text-black px-7 py-3.5 font-semibold">
              Demander un devis gratuit
            </a>
            <a href="#galerie" className="rounded-2xl border border-white/15 px-7 py-3.5 font-medium text-white">
              Voir mes réalisations
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-[#131314]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold">Mes prestations</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {services.map((service) => (
              <div key={service.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-7">
                <h3 className="text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 text-white/70 leading-relaxed">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold">Pourquoi me choisir ?</h2>
          <p className="mt-6 text-white/70 max-w-2xl text-lg leading-relaxed">
            Je réalise vos travaux comme si c’était pour chez moi : propre, sérieux et avec le souci du détail.
          </p>
        </div>
      </section>

      <section id="galerie" className="py-24 bg-[#101011]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold">Galerie de chantiers</h2>
          <p className="mt-6 text-white/70 max-w-2xl">
            Quelques exemples de réalisations. Vous pourrez remplacer ces emplacements par vos vraies photos de chantier.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {galerie.map((label) => (
              <div
                key={label}
                className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5"
              >
                <div className="h-64 bg-gradient-to-br from-[#2a2a2d] to-[#171719] flex items-center justify-center text-white/30 text-sm uppercase tracking-[0.18em]">
                  {label}
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-sm tracking-[0.12em] uppercase text-white">Votre photo ici</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#131314]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold">Avis clients</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {avis.map((quote, index) => (
              <div key={index} className="rounded-[2rem] border border-white/10 bg-white/5 p-7">
                <p className="text-white/80 leading-relaxed">{quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold">Contact</h2>
          <p className="mt-6 text-white/70 text-lg leading-relaxed">
            Intervention à Saint-Quentin (02100) et alentours. Contactez-moi pour discuter de votre projet.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+33650704780" className="rounded-2xl bg-[#c9a35f] text-black px-6 py-3 font-semibold">
              06 50 70 47 80
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 text-center py-6 text-white/50">
        Lombard Multiservice • Saint-Quentin (02100)
      </footer>
    </div>
  );
}
