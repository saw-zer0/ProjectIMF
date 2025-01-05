import TabbedInterface from './TabbedInterface'

export default function TabbedPage() {
  return (
    (<div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <h1
          className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center text-gray-800">Tabbed Interface</h1>
        <TabbedInterface />
      </div>
    </div>)
  );
}

