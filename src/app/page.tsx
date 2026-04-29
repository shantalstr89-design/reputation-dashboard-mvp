export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <main className="max-w-4xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-4">Reputation Dashboard MVP</h1>
        <p className="text-lg mb-6">
          An AI-driven dashboard for local business reputation management.
        </p>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Tech Stack</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Frontend: Next.js 15 (App Router)</li>
            <li>Styling: Tailwind CSS & Shadcn UI</li>
            <li>AI Engine: Claude 3.5 Sonnet</li>
            <li>Authentication: Clerk</li>
            <li>Database: Supabase</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
