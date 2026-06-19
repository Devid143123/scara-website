export default function Robot() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 text-center">
          <span className="badge mb-4">The Robot</span>
          <h1 className="h-display mb-4">A SCARA built to teach.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            3 degrees of freedom. Aluminium and 3D-printed parts. Stepper and brushless motors. An overhead camera and a vacuum gripper. Everything you need to learn vision-guided pick-and-place from the ground up.
          </p>
        </div>
      </section>

      {/* Big photo */}
      <section className="section">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden bg-gray-100">
            <img src={`${import.meta.env.BASE_URL}images/hero-robot.jpg`} alt="SCARA robot side profile" className="w-full"/>
          </div>
          <div>
            <h2 className="h-section mb-6">Real hardware. Real motion.</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>The arm has two revolute joints in the horizontal plane and a prismatic joint that drives the vertical spindle. With both shoulder and elbow joints rotating about a common vertical axis, the SCARA is fast, precise, and ideal for top-down pick-and-place tasks.</p>
              <p>The mechanical platform was originally designed in a previous Bachelor thesis by <strong>SRONG Ougy</strong> and <strong>VANN Panha</strong>, then extended in this work with the electronics, the control software, the vision system, and the digital twin.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <SpecBox label="Degrees of freedom" value="3"/>
              <SpecBox label="Arm reach" value="≈ 300 mm"/>
              <SpecBox label="Spindle stroke" value="105 mm"/>
              <SpecBox label="Gripper" value="Pneumatic vacuum"/>
            </div>
          </div>
        </div>
      </section>

      {/* Build it yourself */}
      <section className="bg-gray-50">
        <div className="section">
          <div className="text-center mb-12">
            <span className="badge mb-4">Three subsystems</span>
            <h2 className="h-section">Three subsystems, one robot.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <SubsystemCard
              img={`${import.meta.env.BASE_URL}images/scara-cad.png`}
              title="Mechanical"
              text="Aluminium frame, 3D-printed brackets, and a vertical ball-screw spindle. Designed in SolidWorks and exported to URDF with the SW2URDF plugin."
              bullets={['SolidWorks CAD', 'SW2URDF export', '3D-printed parts', 'Vertical ball-screw']}
            />
            <SubsystemCard
              img={`${import.meta.env.BASE_URL}images/yolo-detection.png`}
              title="Vision"
              text="An overhead webcam streams to a custom YOLOv8 model trained on red, green, and yellow cubes. The model reports both the colour and the position of every cube."
              bullets={['YOLOv8 (Ultralytics)', 'Roboflow dataset', 'Transfer learning', '0.97+ confidence']}
            />
            <SubsystemCard
              img={`${import.meta.env.BASE_URL}images/rviz-twin.png`}
              title="Software"
              text="ROS 2 Humble with ros2_control on the real arm, and the same control stack with mock_components for the simulation. A digital twin keeps both views synchronised in real time."
              bullets={['ROS 2 Humble', 'ros2_control', 'RViz digital twin', 'Python nodes']}
            />
          </div>
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="section">
        <div className="text-center mb-12">
          <span className="badge mb-4">Inside the software</span>
          <h2 className="h-section">From topic to motor command.</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            The vision system, the trajectory planner, the digital twin and the motor driver all communicate through standard ROS 2 topics exactly the same way large industrial robots do.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden bg-white border border-gray-200 p-6">
          <img src={`${import.meta.env.BASE_URL}images/ros2-arch.png`} alt="ROS 2 architecture" className="w-full"/>
        </div>
      </section>

      {/* What it sorts */}
      <section className="bg-gray-50">
        <div className="section">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="h-section mb-4">Coloured cubes, custom boxes.</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                SCARA EDU sorts small coloured cubes (30 mm × 30 mm × 10 mm) into matching drop-off boxes (50 mm × 50 mm × 50 mm). The boxes are intentionally larger than the cubes so that the robot does not need millimetre-perfect placement to drop the cube cleanly inside.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <ColorChip color="bg-red-500"    label="Red"/>
                <ColorChip color="bg-green-500"  label="Green"/>
                <ColorChip color="bg-yellow-400" label="Yellow"/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-200 p-4">
                <img src={`${import.meta.env.BASE_URL}images/cube.png`} alt="Cube design" className="w-full"/>
                <div className="text-center text-sm font-semibold mt-2">30×30×10 mm cube</div>
              </div>
              <div className="rounded-2xl overflow-hidden bg-white border border-gray-200 p-4">
                <img src={`${import.meta.env.BASE_URL}images/box.png`} alt="Box design" className="w-full"/>
                <div className="text-center text-sm font-semibold mt-2">50×50×50 mm box</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function SpecBox({label,value}){
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
      <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">{label}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  )
}

function SubsystemCard({img,title,text,bullets}){
  return (
    <div className="card !p-6 flex flex-col">
      <div className="aspect-video bg-gray-50 rounded-2xl overflow-hidden mb-5 -mx-2 flex items-center justify-center">
        <img src={img} alt="" className="w-full h-full object-cover"/>
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed mb-4 text-sm">{text}</p>
      <ul className="text-sm text-gray-600 space-y-1.5 mt-auto">
        {bullets.map(b => (
          <li key={b} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500"/>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ColorChip({color,label}){
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-3 flex flex-col items-center gap-2">
      <div className={`w-12 h-12 rounded-xl ${color}`}/>
      <span className="text-sm font-semibold">{label}</span>
    </div>
  )
}
