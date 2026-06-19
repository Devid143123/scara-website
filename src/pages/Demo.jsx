export default function Demo() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 text-center">
          <span className="badge mb-4">In action</span>
          <h1 className="h-display mb-4">See it sort, see it think.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch the SCARA detect three coloured cubes, pick them with a pneumatic gripper, and drop them into the correct box while the digital twin in RViz mirrors every move in real time.
          </p>
        </div>
      </section>

      {/* YouTube embed */}
      <section className="section">
        <div className="aspect-video rounded-3xl overflow-hidden border border-gray-200 bg-black shadow-2xl shadow-primary-500/10">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/_PptBf1Fi5g"
            title="SCARA EDU Demonstration"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* Detection showcase */}
      <section className="bg-gray-50">
        <div className="section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge mb-4">YOLOv8 in action</span>
              <h2 className="h-section mb-4">Recognising three cubes at 99% confidence.</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                The custom YOLOv8 model was trained on a dataset of cube photographs collected with the same overhead webcam used at runtime. After tuning the dataset balance and adding more red-cube samples under different lighting, the model achieved equally strong detection across all three colour classes.
              </p>
              <div className="grid grid-cols-3 gap-3">
                <ConfBox color="bg-red-500"     label="Red"    score="0.98"/>
                <ConfBox color="bg-green-500"   label="Green"  score="0.99"/>
                <ConfBox color="bg-yellow-400"  label="Yellow" score="0.97"/>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden bg-white border border-gray-200 p-3">
              <img src={`${import.meta.env.BASE_URL}images/yolo-detection.png`} alt="YOLO detection result" className="w-full rounded-2xl"/>
            </div>
          </div>
        </div>
      </section>

      {/* Results graphs */}
      <section className="section">
        <div className="text-center mb-12">
          <span className="badge mb-4">Measured results</span>
          <h2 className="h-section">Performance, not promises.</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Every claim about SCARA EDU is backed by a recording. Here are some of the graphs produced during the experiments documented in the thesis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <ResultCard
            img={`${import.meta.env.BASE_URL}images/graph-xy.png`}
            title="Square trajectory"
            text="The arm tracing a 100 mm square; the dashed line is the reference, the solid line is the recorded path."
          />
          <ResultCard
            img={`${import.meta.env.BASE_URL}images/graph-tracking.png`}
            title="Tracking error"
            text="Sub-millimetre tracking error during the steady-state square trace, after the home-to-corner setup phase."
          />
          <ResultCard
            img={`${import.meta.env.BASE_URL}images/graph-air.png`}
            title="Air-tank consumption"
            text="Nine sequential picks on a single tank fill. Average drop of 0.56 atm per pick."
          />
        </div>
      </section>

      {/* Digital twin highlight */}
      <section className="bg-gradient-to-br from-dark-900 to-dark-800 text-white">
        <div className="section">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-primary-500/20 text-primary-100 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
                Live Digital Twin
              </span>
              <h2 className="h-section mb-4">Two computers. One robot. Real-time.</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                The simulation runs on one machine and the physical robot on another. They are joined by a local wireless network where standard ROS 2 topics travel back and forth. The result: every joint angle of the real robot is reflected in the virtual one with sub-degree agreement.
              </p>
              <a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-white text-dark-900 font-semibold px-6 py-3 rounded-full hover:bg-gray-100">
                Read the source code →
              </a>
            </div>
            <div className="rounded-3xl overflow-hidden border-4 border-dark-700">
              <img src={`${import.meta.env.BASE_URL}images/rviz-twin.png`} alt="RViz digital twin" className="w-full"/>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function ConfBox({color,label,score}){
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 flex items-center gap-3">
      <div className={`w-10 h-10 rounded-lg ${color}`}/>
      <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="font-mono font-bold text-lg">{score}</div>
      </div>
    </div>
  )
}

function ResultCard({img,title,text}){
  return (
    <div className="card !p-5">
      <div className="aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden mb-4 flex items-center justify-center">
        <img src={img} alt={title} className="w-full h-full object-contain p-3"/>
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
    </div>
  )
}