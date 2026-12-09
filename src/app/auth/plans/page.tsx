import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  Crown,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const freeTrialFeatures = [
  "Full access to CRM features",
  "Manage companies and contacts",
  "Track leads and sales opportunities",
  "Manage deals, tasks, and activities",
  "Centralized customer management",
  "No credit card required",
];

const paidFeatures = [
  "Everything included in the free trial",
  "Continuous access to your CRM workspace",
  "Flexible subscription options",
  "Priority support",
];

export default function PlansPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8f9fc] px-5 py-14 sm:px-8 lg:py-15">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-violet-200/40 blur-[120px]" />
        <div className="absolute -right-40 top-96 h-80 w-80 rounded-full bg-indigo-200/30 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-medium text-violet-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Simple and flexible plans
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Start growing with{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Vertex CRM
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Choose the plan that works for your business. Start with a 30-day
            free trial and explore everything Vertex CRM has to offer.
          </p>
        </div>

        {/* Plans */}
        <div className="mx-auto grid max-w-4xl gap-7 lg:grid-cols-2 lg:items-stretch">
          {/* Free Trial */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-violet-500 bg-white shadow-xl shadow-violet-200/40">
            <div className="absolute right-5 top-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-semibold text-violet-700">
                <Sparkles className="h-3.5 w-3.5" />
                Recommended
              </span>
            </div>

            <div className="p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <Zap className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">Free Trial</h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Everything you need to get started and experience Vertex CRM.
              </p>

              <div className="mt-7 flex items-end gap-2">
                <span className="text-5xl font-bold tracking-tight text-slate-950">
                  $0
                </span>
                <span className="pb-2 text-sm text-slate-500">/ 30 days</span>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-lg bg-violet-50 px-3.5 py-3 text-sm font-medium text-violet-800">
                <Clock3 className="h-4 w-4 shrink-0" />
                Enjoy 30 days of free access
              </div>

              <Link
                href="/auth/register?plan=free-trial"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:from-violet-700 hover:to-indigo-700 hover:shadow-xl"
              >
                Get Started for Free
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-3 text-center text-xs text-slate-500">
                No credit card required
              </p>
            </div>

            <div className="mx-7 border-t border-slate-100 sm:mx-9" />

            <div className="flex-1 p-7 pt-6 sm:p-9 sm:pt-7">
              <p className="mb-5 text-sm font-semibold text-slate-900">
                What's included
              </p>

              <ul className="space-y-4">
                {freeTrialFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm leading-5 text-slate-600">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Paid Plan */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="absolute right-5 top-5">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500">
                Coming Soon
              </span>
            </div>

            <div className="p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                <Crown className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-bold text-slate-900">
                Business Plan
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Keep your business moving with uninterrupted access to Vertex
                CRM.
              </p>

              <div className="mt-7 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-tight text-slate-400">
                  Coming soon
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-lg bg-slate-50 px-3.5 py-3 text-sm text-slate-600">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Flexible subscription options
              </div>

              <button
                type="button"
                disabled
                className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-3.5 text-sm font-semibold text-slate-400"
              >
                <Crown className="h-4 w-4" />
                Available Soon
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Paid subscriptions are not available yet
              </p>
            </div>

            <div className="mx-7 border-t border-slate-100 sm:mx-9" />

            <div className="flex-1 p-7 pt-6 sm:p-9 sm:pt-7">
              <p className="mb-5 text-sm font-semibold text-slate-900">
                Planned benefits
              </p>

              <ul className="space-y-4">
                {paidFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm leading-5 text-slate-500">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-violet-700 transition hover:text-violet-900"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-5 text-xs text-slate-400">
            © {new Date().getFullYear()} Vertex CRM. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
