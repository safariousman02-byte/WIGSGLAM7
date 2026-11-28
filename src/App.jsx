function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Tailwind Works!
        </h1>
        <p className="text-gray-600 mb-6">
          This card is styled using utility classes.
        </p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Click Me
        </button>
      </div>
    </div>
  );
}

export default App;
