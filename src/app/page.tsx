import InteractiveUI from './components/InteractiveUI';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 relative overflow-hidden">
      <div className="relative z-10 p-8 rounded-lg glass-effect">
        <h1 className="text-5xl font-bold mb-4 text-center text-gray-800 dark:text-white drop-shadow-lg">
          Innovate. Create. Elevate.
        </h1>
        <p className="text-xl text-center text-gray-600 dark:text-gray-300 mb-8">
          Leading the future of technology with cutting-edge solutions.
        </p>
        <div className="flex justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
            Learn More
          </button>
        </div>
        <InteractiveUI />
      </div>
    </main>
  );
}
