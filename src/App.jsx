export default function App() {
  return (
    <div className="pcb-bg text-white overflow-x-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        {/* GLOW BLOBS */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        {/* PCB TRACES */}
        <div className="trace top-[18%] left-0 w-[400px]"></div>

        <div className="trace top-[35%] right-0 w-[500px] rotate-180"></div>

        <div className="trace top-[60%] left-[10%] w-[600px]"></div>

        <div className="trace bottom-[15%] right-[10%] w-[450px] rotate-180"></div>

      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-md border-b border-cyan-500/20 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-cyan-400 tracking-widest">
            KIRTAN.exe
          </h1>

          <div className="hidden md:flex gap-8 text-sm">

            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#experience" className="hover:text-cyan-400 transition">
              Experience
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <p className="text-cyan-400 tracking-[0.3em] mb-4">
              EMBEDDED SYSTEMS ENGINEER
            </p>

            <h1 className="text-6xl md:text-7xl font-bold leading-tight">

              DOMADIYA <br />

              <span className="text-cyan-400">
                KIRTAN
              </span>

            </h1>

            <p className="text-gray-400 mt-8 text-lg leading-relaxed max-w-xl">

              Electronics & Communication Engineering student passionate
              about Embedded Systems, Robotics, IoT, PCB Design,
              Autonomous Systems and Renewable Energy Technologies.

            </p>

            {/* BUTTONS */}
            <div className="flex gap-5 mt-10">

              <a
                href="https://linkedin.com/in/kirtandomadiya25"
                target="_blank"
                className="px-6 py-3 border border-cyan-400 rounded-2xl hover:bg-cyan-400 hover:text-black transition"
              >
                LinkedIn
              </a>

              <a
                href="/resume.pdf"
                className="px-6 py-3 bg-cyan-400 text-black rounded-2xl font-bold hover:scale-105 transition"
              >
                Resume
              </a>

            </div>

          </div>

          {/* IMAGE */}
          <div className="flex justify-center">

            <div className="relative">

              {/* GLOW */}
              <div className="absolute inset-0 rounded-[30px] bg-cyan-400 blur-3xl opacity-30 animate-pulse"></div>

              <img
                src="/profile.png"
                alt="profile"
                className="relative w-[320px] md:w-[420px] rounded-[30px] border border-cyan-400/60 shadow-[0_0_100px_rgba(0,247,255,0.4)] floaty"
              />

              {/* PCB NODES */}
              <div className="absolute -top-4 -left-4 w-4 h-4 rounded-full bg-cyan-400 neon-glow"></div>

              <div className="absolute -bottom-4 -right-4 w-4 h-4 rounded-full bg-cyan-400 neon-glow"></div>

            </div>

          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-28"
      >

        <h2 className="text-5xl font-bold text-cyan-400 mb-12">
          About Me
        </h2>

        <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-10">

          <p className="text-gray-300 text-lg leading-loose">

            I am a passionate Electronics & Communication Engineering student
            at Dharmsinh Desai University with strong interest in Embedded Systems,
            Robotics, IoT, PCB Design and Intelligent Autonomous Machines.

            <br /><br />

            I enjoy developing real-world engineering solutions using
            microcontrollers, sensors, communication protocols and power systems.
            My technical interests include Embedded C, ESP32 development,
            hardware interfacing, renewable energy systems and robotics automation.

            <br /><br />

            I continuously explore new technologies in embedded engineering,
            electronics hardware design and intelligent control systems while
            building practical projects focused on innovation and real-world impact.

          </p>

        </div>

      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="max-w-7xl mx-auto px-6 py-28"
      >

        <h2 className="text-5xl font-bold text-cyan-400 mb-16">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* PROGRAMMING */}
          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300 mb-6">
              Programming
            </h3>

            <div className="space-y-4 text-gray-300">

              <p>• Embedded C</p>
              <p>• C Programming</p>
              <p>• Python</p>
              <p>• Verilog HDL</p>
              <p>• Arduino IDE</p>

            </div>

          </div>

          {/* HARDWARE */}
          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300 mb-6">
              Hardware
            </h3>

            <div className="space-y-4 text-gray-300">

              <p>• Arduino</p>
              <p>• ESP32</p>
              <p>• Raspberry Pi</p>
              <p>• Sensor Interfacing</p>
              <p>• PCB Design</p>

            </div>

          </div>

          {/* SOFTWARE */}
          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300 mb-6">
              Software
            </h3>

            <div className="space-y-4 text-gray-300">

              <p>• KiCad</p>
              <p>• Proteus</p>
              <p>• Multisim</p>
              <p>• VS Code</p>
              <p>• GitHub</p>

            </div>

          </div>

          {/* SOFT SKILLS */}
          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300 mb-6">
              Soft Skills
            </h3>

            <div className="space-y-4 text-gray-300">

              <p>• Problem Solving</p>
              <p>• Team Collaboration</p>
              <p>• Communication</p>
              <p>• Technical Research</p>
              <p>• Project Management</p>

            </div>

          </div>

        </div>

      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-28"
      >

        <h2 className="text-5xl font-bold text-cyan-400 mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-5 text-cyan-300">
              Leaf Collecting Autonomous Rover
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Designed an IoT-enabled autonomous rover capable of collecting
              leaves and converting them into organic manure. The system uses
              embedded control logic, motor drivers and sensor-based navigation.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-5 text-cyan-300">
              Gesture Controlled Car
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Developed a wireless ESP32-based gesture-controlled robotic car
              using motion sensors and real-time signal processing for direction
              mapping and vehicle control.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-5 text-cyan-300">
              Solar Powered Mobile Charger
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Built an off-grid solar charging system using DC-DC conversion
              techniques and voltage regulation for portable renewable charging
              applications.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold mb-5 text-cyan-300">
              Sign-to-Speech Communication System
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Developed a Raspberry Pi based communication platform that converts
              sign gestures into speech output to assist speech-impaired individuals.
            </p>

          </div>

        </div>

      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="max-w-6xl mx-auto px-6 py-28"
      >

        <h2 className="text-5xl font-bold text-cyan-400 mb-16">
          Experience
        </h2>

        <div className="space-y-8">

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300">
              ACDC Technologies
            </h3>

            <p className="text-gray-400 mt-2">
              Embedded Intern • 2026
            </p>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Worked on fundamentals of embedded systems development,
              electronic hardware interfacing, Embedded C concepts,
              serial communication protocols and microcontroller workflows.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300">
              Rayzon Solar Limited
            </h3>

            <p className="text-gray-400 mt-2">
              Summer Intern • 2025
            </p>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Explored industrial-scale solar panel manufacturing,
              quality testing processes and renewable energy system operations.
            </p>

          </div>

        </div>

      </section>

      {/* EDUCATION */}
      <section className="max-w-6xl mx-auto px-6 py-28">

        <h2 className="text-5xl font-bold text-cyan-400 mb-16">
          Education
        </h2>

        <div className="space-y-8">

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300">
              Dharmsinh Desai University
            </h3>

            <p className="text-gray-300 mt-2">
              B.Tech in Electronics & Communication Engineering
            </p>

            <p className="text-gray-400 mt-2">
              2023 - 2027
            </p>

            <p className="text-gray-500 mt-2">
              Current CGPA: 7.98
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300">
              GSEB Higher Secondary Education
            </h3>

            <p className="text-gray-300 mt-2">
              Class 12 Science
            </p>

            <p className="text-gray-400 mt-2">
              Percentage: 54%
            </p>

            <p className="text-gray-500 mt-2">
              2023
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-400/20 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-cyan-300">
              GSEB Secondary Education
            </h3>

            <p className="text-gray-300 mt-2">
              Class 10
            </p>

            <p className="text-gray-400 mt-2">
              Percentage: 83.8%
            </p>

            <p className="text-gray-500 mt-2">
              2021
            </p>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 py-28 text-center"
      >

        <h2 className="text-5xl font-bold text-cyan-400 mb-10">
          Contact
        </h2>

        <p className="text-xl text-gray-300 mb-4">
          kirtandomadiya25@gmail.com
        </p>

        <p className="text-gray-400">
          Surat, Gujarat, India
        </p>

      </section>

    </div>
  );
}