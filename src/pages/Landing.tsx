import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MousePointer2, LineChart, Layers } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { AppHeader } from '../components/AppHeader';
import { pageView, track } from '../lib/analytics';
export function Landing() {
  useEffect(() => {
    pageView('/');
  }, []);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Early preview · MVP
              </div>
              <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">
                Drag any window. <br className="hidden sm:block" />
                Understand what moved the chart.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Tickline turns price action into context. Highlight any date
                range on a stock chart and instantly surface the events,
                signals, and filings that explain it.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="lg"
                  asChild
                  onClick={() =>
                  track('cta_clicked', {
                    cta: 'get_started'
                  })
                  }>
                  
                  <Link to="/signup">
                    Get started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/login">I have an account</Link>
                </Button>
              </div>
            </div>

            {/* Decorative chart preview */}
            <div className="mx-auto mt-16 max-w-4xl">
              <div className="rounded-xl border border-border bg-card p-2 shadow-sm">
                <div className="rounded-lg bg-secondary/40 p-6">
                  <svg
                    viewBox="0 0 800 220"
                    className="h-44 w-full sm:h-56"
                    preserveAspectRatio="none">
                    
                    <defs>
                      <linearGradient
                        id="hero-grad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">
                        
                        <stop
                          offset="0%"
                          stopColor="var(--chart-1)"
                          stopOpacity="0.25" />
                        
                        <stop
                          offset="100%"
                          stopColor="var(--chart-1)"
                          stopOpacity="0" />
                        
                      </linearGradient>
                    </defs>
                    <rect
                      x="280"
                      y="20"
                      width="220"
                      height="180"
                      fill="var(--foreground)"
                      fillOpacity="0.07"
                      stroke="var(--foreground)"
                      strokeOpacity="0.2"
                      strokeDasharray="4 3" />
                    
                    <path
                      d="M0,160 C80,140 130,170 180,150 C230,130 260,90 320,80 C380,70 420,130 480,110 C540,90 600,40 680,55 C740,65 780,80 800,75 L800,220 L0,220 Z"
                      fill="url(#hero-grad)" />
                    
                    <path
                      d="M0,160 C80,140 130,170 180,150 C230,130 260,90 320,80 C380,70 420,130 480,110 C540,90 600,40 680,55 C740,65 780,80 800,75"
                      fill="none"
                      stroke="var(--chart-1)"
                      strokeWidth="2" />
                    
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-secondary/20">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
              {
                icon: LineChart,
                title: 'Clean, focused charts',
                body: 'No dashboards crammed with noise. Just the price, the timeline, and the controls you need.'
              },
              {
                icon: MousePointer2,
                title: 'Drag to investigate',
                body: 'Highlight any window on the chart to pull up annotations tied to that exact time range.'
              },
              {
                icon: Layers,
                title: 'Built to extend',
                body: 'A clean architecture means real data, news feeds, and signals slot in without rewrites.'
              }].
              map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className="rounded-lg border border-border bg-card p-6">
                    
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-foreground text-background">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {f.body}
                    </p>
                  </div>);

              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <div>
            © {new Date().getFullYear()} Tickline. Mock data — for
            demonstration only.
          </div>
          <div>v0.1 · MVP</div>
        </div>
      </footer>
    </div>);

}