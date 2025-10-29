import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* Header */}
        <header className="text-center mb-16">
          <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-xl">
            <img 
              src="/profile.jpg" 
              alt="Scott Bartram" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h1 className="text-6xl font-bold mb-3 text-gray-900 dark:text-white">
            Scott Bartram
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-400 mb-6">
            Cybersecurity Professional
          </p>
          
          <div className="flex gap-4 justify-center items-center">
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
              Security+ Certified
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium">
              Network+ Certified
            </span>
          </div>
          
          <div className="mt-6">
            <a 
              href="https://github.com/scottbartram9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block hover:opacity-70 transition-opacity"
            >
              <svg 
                className="w-8 h-8 fill-gray-700 dark:fill-gray-300" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="space-y-8">
          
          {/* About */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2 inline-block">
              About Me
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
              A recent cybersecurity graduate with a strong foundation in security principles and hands-on experience through academic projects, an internship, and certifications such as Security+ and Network+. I am skilled in network monitoring, threat analysis, incident response, and vulnerability assessment. Eager to contribute to a Security Operations Center (SOC) or entry-level cybersecurity role.
            </p>
          </section>

          {/* Experience */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2 inline-block">
              Experience
            </h2>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Applied Research Laboratory Internship
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">University Park, PA</p>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1 text-lg">▸</span>
                  <span>Provided technical support by troubleshooting hardware, software, and system issues for end users, resulting in improved system performance and user satisfaction</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1 text-lg">▸</span>
                  <span>Resolved hardware/software issues, improving system reliability and performance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1 text-lg">▸</span>
                  <span>Aided cybersecurity efforts by monitoring systems for prohibited software installations, enhancing network security</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1 text-lg">▸</span>
                  <span>Participated in equipment audits and maintained inventory records</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Skills */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2 inline-block">
              Skills
            </h2>
            <div className="flex flex-wrap gap-3 mt-6">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Malware & Forensics Analysis
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Incident Response
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Network Intrusion Detection
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Splunk
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Wireshark
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                TCP/IP
              </span>
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-5 py-2.5 rounded-lg text-sm font-medium border border-blue-200 dark:border-blue-800">
                Linux & Windows
              </span>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white border-b-2 border-blue-500 pb-2 inline-block">
              Contact
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mt-4 text-lg">
              <span className="font-semibold">Email:</span>{" "}
              <a href="mailto:scottbartram9@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                scottbartram9@gmail.com
              </a>
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}