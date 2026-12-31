import { Clapperboard } from 'lucide-react'

function App() {
  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-canvas px-6 py-16 text-text-primary">
      {/* Subtle ambient studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-blue/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 h-96 w-[34rem] -translate-x-1/2 rounded-full bg-accent-violet/10 blur-3xl"
      />

      <section
        aria-labelledby="studioflow-title"
        className="relative w-full max-w-md rounded-card border border-border-subtle bg-surface/90 p-8 text-center shadow-studio backdrop-blur-sm transition-colors duration-300 hover:border-border-strong sm:p-10"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue-soft to-accent-violet-soft text-accent-blue shadow-icon ring-1 ring-border-subtle transition-transform duration-300 hover:scale-105">
          <Clapperboard className="h-7 w-7 text-accent-violet" strokeWidth={1.75} aria-hidden="true" />
        </div>

        <h1
          id="studioflow-title"
          className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl"
        >
          StudioFlow
        </h1>

        <p className="mt-2 bg-gradient-to-r from-accent-blue to-accent-violet bg-clip-text text-sm font-medium tracking-wide text-transparent uppercase">
          Creative Release Management
        </p>

        <div className="mx-auto my-6 h-px w-16 bg-gradient-to-r from-transparent via-border-strong to-transparent" />

        <p className="text-sm leading-relaxed text-text-secondary">
          Project foundation is ready. Core creative workspace and release
          workflows will be built in the upcoming phases.
        </p>
      </section>
    </main>
  )
}

export default App
