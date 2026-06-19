export default function Team() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 text-center">
          <span className="badge mb-4">The Team</span>
          <h1 className="h-display mb-4">Two students. One robot.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            SCARA EDU is the joint Bachelor thesis of two students at the Institute of Technology of Cambodia, supervised by a lecturer at ECAM-LaSalle Phnom Penh, and built on top of the mechanical platform of a previous senior thesis.
          </p>
        </div>
      </section>

      {/* Main team */}
      <section className="section">
        <h2 className="h-section text-center mb-12">Authors</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Person
            photo={`${import.meta.env.BASE_URL}images/team-sarin.jpg`}
            name="SARIN Chandevid"
            role="Software (Simulation & Digital Twin)"
            text="Designed and implemented the URDF model, the ROS 2 control stack, the kinematics, the trajectory generator, the YOLOv8 training pipeline, and the digital-twin bridge."
          />
          <Person
            photo={`${import.meta.env.BASE_URL}images/team-reach.png`}
            name="SAR Seihak Reach"
            role="Hardware (Electronics & Real-Time Control)"
            text="Built the motor drive electronics, implemented real-time joint control on the physical robot, integrated the pneumatic vacuum gripper, and calibrated the overhead camera."
          />
        </div>
      </section>

      {/* Supervisor */}
      <section className="bg-gray-50">
        <div className="section">
          <h2 className="h-section text-center mb-12">Supervisor</h2>
          <div className="max-w-2xl mx-auto">
            <Person
              photo={`${import.meta.env.BASE_URL}images/team-sarot.png`}
              name="Asst. Prof. Dr. SRANG Sarot"
              role="Head of ECAM-LaSalle Phnom Penh and DCLab"
              text="Guided the project through weekly meetings throughout the academic year, including across the geographic split between France and Cambodia. Provided technical direction, problem-solving support, and final review."
              wide
            />
          </div>
        </div>
      </section>

      {/* Previous thesis */}
      <section className="section">
        <h2 className="h-section text-center mb-4">Standing on the shoulders of seniors.</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          The mechanical SCARA platform that this project extends was designed and built in a previous Bachelor thesis. Their design is the physical foundation of everything that runs on top of it today.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Person
            photo={`${import.meta.env.BASE_URL}images/team-ougy.png`}
            name="SRONG Ougy"
            role="Previous Thesis (Mechanical Design)"
            text="Mechanical design of the SCARA arm, link sizing, and motor selection."
          />
          <Person
            photo={`${import.meta.env.BASE_URL}images/team-panha.png`}
            name="VANN Panha"
            role="Previous Thesis (Mechanical Design)"
            text="Assembly, fabrication, and initial bring-up of the SCARA mechanical platform."
          />
        </div>
      </section>

      {/* Institute */}
      <section className="bg-gradient-to-br from-dark-900 to-dark-800 text-white">
        <div className="section text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-6 text-3xl">🎓</div>
          <h2 className="h-section mb-3">Built at the Institute of Technology of Cambodia</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            ITC-ECAM La Salle, Phnom Penh department of of Industrial and Mechanical Engineering. Bachelor Thesis, 2026.
          </p>
        </div>
      </section>
    </div>
  )
}

function Person({photo, name, role, text, wide}) {
  return (
    <div className={`card !p-6 ${wide ? '!flex !items-start gap-6' : ''}`}>
      <div className={`shrink-0 ${wide ? 'mb-0' : 'mb-5'}`}>
        <div className={`w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 border-4 border-white shadow-lg`}>
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div>
        <h3 className="font-bold text-xl mb-1">{name}</h3>
        <div className="text-sm text-primary-500 font-semibold mb-3">{role}</div>
        <p className="text-gray-600 leading-relaxed text-sm">{text}</p>
      </div>
    </div>
  )
}