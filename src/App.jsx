export default function EEGDroneProjectPage() {
  const teamMembers = [
    "Khalid Mohamed Khamis",
    "Mahmoud Ayman Abo Elnaga",
    "Kaream M. Elerian",
    "Youssef Bahgat Barary",
    "Resk Essam Ellboudy",
    "Aya Mohamed Shebl",
    "Rana Amin Bishr",
    "Nourhan Ibrahim El-Saeed",
  ];

  const features = [
    {
      title: "EEG Signal Acquisition",
      description:
        "Capture brain activity and hand gesture intentions using EEG sensors and Brain-Computer Interface technology.",
    },
    {
      title: "AI Gesture Recognition",
      description:
        "Machine learning models classify movement intentions and convert them into drone commands.",
    },
    {
      title: "Real-Time Drone Control",
      description:
        "Wireless communication enables live navigation and intelligent drone movement.",
    },
    {
      title: "Rescue & Surveillance",
      description:
        "Designed for emergency response, dangerous environments, and smart monitoring systems.",
    },
  ];

  const technologies = [
    "Artificial Intelligence",
    "Machine Learning",
    "EEG Sensors",
    "Brain-Computer Interface",
    "Robotics",
    "Drone Systems",
    "Signal Processing",
    "Real-Time Communication",
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 bg-gradient-to-b from-slate-950 via-black to-slate-900">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.4),transparent_60%)]" />

        <div className="relative z-10 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
            Hand-Controlled Rescue Drone Using EEG-Based Gesture Recognition
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 leading-relaxed max-w-4xl mx-auto">
            An intelligent drone system powered by Artificial Intelligence,
            Brain-Computer Interface technology, and EEG signal analysis to
            enable real-time gesture-based drone control.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-12">

          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-8">Project Overview</h2>

          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            This project introduces a smart rescue drone controlled through EEG
            signal analysis and AI-powered gesture recognition. The system uses
            Brain-Computer Interface technology to interpret human intentions
            and convert them into drone movement commands.
          </p>

          <p className="text-slate-300 text-lg leading-relaxed">
            The project combines Robotics, Machine Learning, Signal Processing,
            and Artificial Intelligence into one integrated system designed for
            rescue missions, surveillance, and intelligent human-drone
            interaction.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-white/5 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14">Technologies Used</h2>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-full bg-black border border-white/10 text-slate-200 hover:bg-white hover:text-black transition-all duration-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-20">
          System Workflow
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            "EEG Signal Collection",
            "Signal Processing",
            "Gesture Classification",
            "Drone Command Execution",
          ].map((step, index) => (
            <div
              key={index}
              className="relative p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10"
            >
              <div className="text-5xl font-black text-white/20 mb-6">
                0{index + 1}
              </div>

              <h3 className="text-xl font-semibold leading-relaxed">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-gradient-to-b from-slate-900 to-black py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            Experimental Results
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Move Left", value: "82%" },
              { label: "Move Right", value: "84%" },
              { label: "Move Forward", value: "81%" },
              { label: "Stay Still", value: "86%" },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white/5 border border-white/10"
              >
                <div className="text-5xl font-extrabold mb-4">
                  {item.value}
                </div>

                <div className="text-slate-300">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Project Team</h2>

          <p className="text-slate-400 text-lg">
            Faculty of Artificial Intelligence — Kafr El-Sheikh University
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 text-center hover:scale-105 transition-all duration-300"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold mb-5">
                {member.charAt(0)}
              </div>

              <h3 className="font-semibold text-lg leading-relaxed">
                {member}
              </h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 text-slate-400 text-lg">
          Supervised by <span className="text-white font-semibold">Dr.
            Fatma M. Talaat</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-slate-500">
        EEG-Based Rescue Drone Project © 2026
      </footer>
    </div>
  );
}
