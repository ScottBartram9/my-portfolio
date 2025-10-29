import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-2 text-gray-900 dark:text-white">
            Scott Bartram
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
            Cybersecurity Professional
          </p>
          <Button asChild>
            <a href="https://github.com/scottbartram9" target="_blank" rel="noopener noreferrer" className="text-gray-100 dark:text-gray-200">
              GitHub
            </a>
          </Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-8 mb-6">
          <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            A recent cybersecurity graduate with a strong foundation in security principles and hands-on experience through academic projects, an internship, and certifications such as Security+ and Network+. I am skilled in network monitoring, threat analysis, incident response, and vulnerability assessment. Eager to contribute to a Security Operations Center (SOC) or entry-level cybersecurity role.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Malware and Forensics Analysis
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Incident Response
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Network Intrusion Detection Systems
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Splunk
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Wireshark
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              TCP/IP
            </span>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-4 py-2 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
              Linux & Windows
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-8">
          <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
            Contact
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            Email: <a href="mailto:scottbartram9@gmail.com" className="text-blue-600 hover:underline font-medium">scottbartram9@gmail.com</a>
          </p>
        </div>

      </div>
    </main>
  );
}