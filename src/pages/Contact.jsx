export default function Contact() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 text-center">
          <span className="badge mb-4">Contact</span>
          <h1 className="h-display mb-4">Get in touch.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are happy to receive questions about the project from students wanting to build their own, from researchers, or from anyone interested in robotics education in Cambodia.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="grid md:grid-cols-3 gap-6">
          <ContactCard icon="📧" title="Email" lines={[
            ['SARIN Chandevid',   'sarinchandevid2019@gmail.com', 'mailto:sarinchandevid2019@gmail.com'],
            ['Institute address', 'devid@itc.edu.kh',             'mailto:devid@itc.edu.kh'],
          ]}/>
          <ContactCard icon="🐙" title="GitHub" lines={[
            ['Repository', 'github.com/Devid143123/scara-vision-thesis', 'https://github.com/Devid143123/scara-vision-thesis'],
          ]}/>
          <ContactCard icon="🎓" title="Institute" lines={[
            ['ITC',         'Institute of Technology of Cambodia', null],
            ['Department',  'Industrial and Mechanical Engineering',     null],
            ['City',        'Phnom Penh, Cambodia',                null],
          ]}/>
        </div>

        <div className="mt-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-3xl p-10 sm:p-14 text-center">
          <h2 className="h-section mb-4">Want to build your own?</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Everything is open-source. Clone the repository, follow the README, and you have a complete vision-guided robot lab on your desk.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-6 py-3 rounded-full hover:bg-gray-100">
              Get the code →
            </a>
            <a href="mailto:sarinchandevid2019@gmail.com"
               className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-primary-700">
              Ask a question
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactCard({icon,title,lines}){
  return (
    <div className="card !p-6">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-bold text-xl mb-4">{title}</h3>
      <ul className="space-y-3">
        {lines.map(([label,value,href],i) => (
          <li key={i}>
            <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className="font-semibold text-dark-900 hover:text-primary-500 break-all">{value}</a>
            ) : (
              <div className="font-semibold text-dark-900">{value}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
