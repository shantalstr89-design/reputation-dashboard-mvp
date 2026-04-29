export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">Reputation Dashboard MVP</h1>
        <p className="text-xl mb-8">
          An AI-driven dashboard for local business reputation management.
        </p>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Features (In Development)</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Centralized Review Feed: Aggregate reviews from multiple sources.</li>
            <li>AI Response Agent: Generate professional, context-aware replies.</li>
            <li>Sentiment Analytics: Visual data on customer satisfaction.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
