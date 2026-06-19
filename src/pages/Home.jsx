import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="badge mb-6">🎓 Open-Source Educational Kit</span>
            <h1 className="h-display mb-6">
              Learn vision-guided<br/>
              <span className="text-primary-500">robotics</span>, the<br/>
              hands-on way.
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
              SCARA EDU is a 3-DOF pick-and-place robot that sees, sorts, and learns. Built around ROS 2 and YOLOv8, with a live digital twin so you can experiment safely before touching real hardware.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/robot" className="btn-primary">
                Explore the Robot
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </Link>
              <Link to="/demo" className="btn-outline">Watch the Demo</Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 text-sm">
              <Stat n="3" l="DOF"/>
              <Stat n="3" l="Color Classes"/>
              <Stat n="99%" l="Detection Confidence"/>
              <Stat n="MIT" l="Open License"/>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-white rounded-[2.5rem] shadow-2xl shadow-primary-500/20 overflow-hidden border-8 border-white">
              <img src={`${import.meta.env.BASE_URL}images/hero-robot.jpg`} alt="SCARA robot" className="w-full h-full object-cover"/>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
              <span className="text-sm font-semibold">Live Digital Twin</span>
            </div>
            <div className="absolute -top-4 -right-4 bg-primary-500 text-white rounded-2xl shadow-xl px-5 py-3">
              <div className="text-xs opacity-90">Built with</div>
              <div className="font-bold">ROS 2 Humble</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU LEARN */}
      <section className="section">
        <div className="text-center mb-16">
          <span className="badge mb-4">What you learn</span>
          <h2 className="h-section mb-4">Three projects in one robot</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Each module of SCARA EDU teaches a different cornerstone of modern robotics from computer vision to real-time motion to system integration.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Feature
            icon="👁️"
            title="Computer Vision"
            text="Train your own YOLOv8 model on Google Colab. Detect red, green, and yellow cubes in real time with an overhead webcam."
            tags={['YOLOv8','Roboflow','OpenCV']}
          />
          <Feature
            icon="🦾"
            title="Motion Planning"
            text="Forward and inverse kinematics, smooth trajectory generation, and pneumatic pick-and-place all in Python."
            tags={['ROS 2','ros2_control','Python']}
          />
          <Feature
            icon="🪞"
            title="Digital Twin"
            text="A live RViz simulation mirrors the real robot over a local network so you can debug safely before touching hardware."
            tags={['RViz','SW2URDF','URDF']}
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50">
        <div className="section">
          <div className="text-center mb-16">
            <span className="badge mb-4">How it works</span>
            <h2 className="h-section mb-4">From camera to cube, in four steps</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Step n="1" title="See"     text="Overhead webcam streams to a YOLOv8 model that detects each coloured cube and its position."/>
            <Step n="2" title="Plan"    text="Inverse kinematics turns the cube position into target joint angles for the SCARA arm."/>
            <Step n="3" title="Act"     text="The arm moves above the cube, a pneumatic vacuum gripper picks it up, and it travels to the correct box."/>
            <Step n="4" title="Reflect" text="Every motion is mirrored live in RViz, so you can compare what should happen with what does happen."/>
          </div>
        </div>
      </section>

      {/* SPEC STRIP */}
      <section className="section">
        <div className="bg-dark-900 text-white rounded-3xl p-10 sm:p-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="h-section mb-4">Built on a foundation of open source.</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Every part of SCARA EDU is in our public repository — the URDF, the kinematics, the trajectory generator, the digital-twin bridge, the YOLO training notebook, and the launch files. Clone it, build it, break it, learn from it.
            </p>
            <a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 bg-white text-dark-900 font-semibold px-6 py-3 rounded-full hover:bg-gray-100">
              View on GitHub →
            </a>
          </div>
          <div className="bg-dark-800 rounded-2xl p-6 font-mono text-sm overflow-x-auto">
            <div className="text-gray-500 mb-3"># Get started</div>
            <pre className="text-gray-200"><code>{`$ git clone https://github.com/
    Devid143123/scara-vision-thesis.git

$ cd scara-vision-thesis
$ colcon build
$ source install/setup.bash

$ ros2 launch scara_sim sim.launch.py
[INFO] [rviz2]: SCARA simulation ready
[INFO] [twin]: digital twin online`}</code></pre>
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({n,l}){
  return (
    <div>
      <div className="text-2xl font-extrabold text-dark-900">{n}</div>
      <div className="text-xs text-gray-500 uppercase tracking-wider">{l}</div>
    </div>
  )
}

function Feature({icon,title,text,tags}){
  return (
    <div className="card">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed mb-5">{text}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(t => <span key={t} className="text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md">{t}</span>)}
      </div>
    </div>
  )
}

function Step({n,title,text}){
  return (
    <div className="relative">
      <div className="w-12 h-12 rounded-2xl bg-primary-500 text-white font-extrabold text-xl flex items-center justify-center mb-4">{n}</div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
    </div>
  )
}
