'use client';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4"><div className="max-w-5xl mx-auto"><h2 className="text-3xl font-bold text-white mb-8">Projects</h2><div className="grid md:grid-cols-2 gap-6">
            <div key="zenflow" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">zenflow</h3><p className="text-gray-400 mt-2">Designed a mindful wellness application, focusing on user-centric flows and calming visual aesthetics to enhance daily well-being.</p></div>
            <div key="yos" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">yos</h3><p className="text-gray-400 mt-2">Developed the user experience and interface for a community-driven platform, fostering engagement and seamless interaction among users.</p></div>
            <div key="silendr" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">silendr</h3><p className="text-gray-400 mt-2">Crafted an intuitive scheduling and event management application, optimizing user flows for efficient planning and coordination.</p></div>
            <div key="nsks" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">nsks</h3><p className="text-gray-400 mt-2">Conceptualized and designed a versatile internal knowledge-sharing system, enhancing team collaboration and information accessibility.</p></div>
            <div key="apm" className="bg-gray-800 rounded-lg p-6"><h3 className="text-xl font-semibold text-white">apm</h3><p className="text-gray-400 mt-2">Led the UI/UX design and information architecture for an Application Performance Monitoring (APM) tool, focusing on clear data visualization and streamlined workflows for developers.</p></div>
          </div></div></section>
  );
}
