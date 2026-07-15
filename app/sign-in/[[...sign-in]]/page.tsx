import { SignIn } from "@clerk/nextjs";

const featurePoints = [
  "Create and manage architecture projects",
  "Collaborate on live system designs",
  "Generate specs from your canvas",
];

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-bg-base px-4 py-8 text-text-primary sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-border-default bg-bg-surface/95 lg:flex-row">
        <aside className="flex flex-col justify-between border-b border-border-default p-8 lg:w-[420px] lg:border-b-0 lg:border-r">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-primary ring-1 ring-accent-primary/20">
                S
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-primary">
                  Spooki AI
                </p>
                <p className="text-sm text-text-secondary">Design systems with clarity</p>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl font-semibold text-text-primary">Sign in to continue</h1>
              <p className="max-w-md text-sm leading-6 text-text-secondary">
                Pick up your architecture work where you left off and move from idea to shared system design quickly.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-text-secondary">
              {featurePoints.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 text-accent-primary">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
          <div className="w-full max-w-md">
            <SignIn
              path="/sign-in"
              routing="path"
              signUpUrl="/sign-up"
              forceRedirectUrl="/editor"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
