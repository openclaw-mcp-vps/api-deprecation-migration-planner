export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Stop Firefighting<br />
          <span className="text-[#58a6ff]">Deprecated APIs</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Automatically scan your GitHub repositories for deprecated API usage and get prioritized, step-by-step migration plans with real code examples — before they break in production.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Migrating — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for first scan. Cancel anytime.</p>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="font-semibold text-white mb-2">Deep Codebase Scan</h3>
            <p className="text-sm text-[#8b949e]">Connects to GitHub and scans every file for deprecated API calls, outdated dependencies, and risky patterns.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📋</div>
            <h3 className="font-semibold text-white mb-2">Automated Migration Plans</h3>
            <p className="text-sm text-[#8b949e]">Generates prioritized task lists with before/after code examples so your team knows exactly what to change.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">⏱️</div>
            <h3 className="font-semibold text-white mb-2">Timeline & Risk Scoring</h3>
            <p className="text-sm text-[#8b949e]">Each deprecated API is scored by severity and deadline so you tackle the highest-risk issues first.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited repository scans",
              "Automated migration plans",
              "Code examples for every fix",
              "Risk scoring & timelines",
              "Team collaboration & sharing",
              "Background processing for large repos",
              "Email alerts for new deprecations"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which languages and frameworks are supported?</h3>
            <p className="text-sm text-[#8b949e]">We support JavaScript, TypeScript, Python, Ruby, and Go. We detect deprecated APIs across popular frameworks like React, Express, Django, Rails, and more — with new ones added regularly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the GitHub integration work?</h3>
            <p className="text-sm text-[#8b949e]">You authorize read-only access to your repositories. We never store your source code — only the scan results and migration plans are saved so your team can collaborate on fixes.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What if I have a large monorepo?</h3>
            <p className="text-sm text-[#8b949e]">Large codebases are processed via background jobs so you never wait on a loading screen. You get an email when your migration plan is ready, no matter the repo size.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} API Deprecation Migration Planner. All rights reserved.
      </footer>
    </main>
  );
}
