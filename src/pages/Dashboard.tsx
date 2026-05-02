import React, { useEffect, useMemo, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
'../components/ui/Select';
import { StockChart, type DateRange } from '../components/StockChart';
import { AnnotationCards } from '../components/AnnotationCards';
import { STOCKS } from '../lib/mockData';
import { pageView, track } from '../lib/analytics';
import { ArrowDownRight, ArrowUpRight, MousePointer2, X } from 'lucide-react';
const RANGES = [
{
  label: '1M',
  days: 30
},
{
  label: '3M',
  days: 90
},
{
  label: '6M',
  days: 180
},
{
  label: '1Y',
  days: 365
}];

export function Dashboard() {
  const [symbol, setSymbol] = useState(STOCKS[0].symbol);
  const [rangeDays, setRangeDays] = useState(180);
  const [selection, setSelection] = useState<DateRange | null>(null);
  const stock = useMemo(
    () => STOCKS.find((s) => s.symbol === symbol)!,
    [symbol]
  );
  const data = useMemo(
    () => stock.history.slice(-rangeDays),
    [stock, rangeDays]
  );
  useEffect(() => {
    pageView('/dashboard');
  }, []);
  // Reset selection when stock or range changes
  useEffect(() => {
    setSelection(null);
  }, [symbol, rangeDays]);
  const latest = data[data.length - 1];
  const first = data[0];
  const change = latest.price - first.price;
  const pct = change / first.price * 100;
  const positive = change >= 0;
  const handleSymbolChange = (v: string) => {
    setSymbol(v);
    track('stock_changed', {
      symbol: v
    });
  };
  const handleRangeChange = (days: number, label: string) => {
    setRangeDays(days);
    track('chart_range_changed', {
      range: label
    });
  };
  const handleSelectionChange = (r: DateRange | null) => {
    setSelection(r);
    if (r)
    track('chart_range_selected', {
      symbol,
      start: r.startDate,
      end: r.endDate,
      days: r.endIndex - r.startIndex
    });
  };
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Stock selector + meta */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Select value={symbol} onValueChange={handleSymbolChange}>
              <SelectTrigger className="w-[220px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STOCKS.map((s) =>
                <SelectItem key={s.symbol} value={s.symbol}>
                    <span className="font-mono font-semibold">{s.symbol}</span>
                    <span className="ml-2 text-muted-foreground">
                      · {s.name}
                    </span>
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            <Badge variant="outline">{stock.sector}</Badge>
          </div>

          <div className="flex items-center gap-1 rounded-md border border-border bg-card p-1">
            {RANGES.map((r) =>
            <button
              key={r.label}
              onClick={() => handleRangeChange(r.days, r.label)}
              className={`rounded px-3 py-1 text-xs font-medium transition-colors ${rangeDays === r.days ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'}`}>
              
                {r.label}
              </button>
            )}
          </div>
        </div>

        {/* Headline */}
        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {stock.name}
            </h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              {stock.description}
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
              ${latest.price.toFixed(2)}
            </div>
            <div
              className={`mt-1 flex items-center justify-end gap-1 font-mono text-sm ${positive ? 'text-emerald-600 dark:text-emerald-500' : 'text-red-600 dark:text-red-500'}`}>
              
              {positive ?
              <ArrowUpRight className="h-4 w-4" /> :

              <ArrowDownRight className="h-4 w-4" />
              }
              {positive ? '+' : ''}
              {change.toFixed(2)} ({positive ? '+' : ''}
              {pct.toFixed(2)}%)
            </div>
          </div>
        </div>

        {/* Chart */}
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Price history</CardTitle>
                <CardDescription className="flex items-center gap-1.5 text-xs">
                  <MousePointer2 className="h-3 w-3" />
                  Click and drag on the chart to select a date range
                </CardDescription>
              </div>
              {selection &&
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSelectionChange(null)}>
                
                  <X className="h-4 w-4" />
                  Clear selection
                </Button>
              }
            </div>
          </CardHeader>
          <CardContent>
            <StockChart
              data={data}
              selection={selection}
              onSelectionChange={handleSelectionChange} />
            
          </CardContent>
        </Card>

        {/* Annotations */}
        <section className="mt-8">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-heading text-lg font-semibold">Annotations</h2>
            {selection &&
            <span className="font-mono text-xs text-muted-foreground">
                {selection.endIndex - selection.startIndex} day window
              </span>
            }
          </div>

          {selection ?
          <AnnotationCards range={selection} symbol={symbol} /> :

          <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-border">
                  <MousePointer2 className="h-5 w-5 text-muted-foreground" />
                </div>
                <h3 className="font-heading text-base font-semibold">
                  No range selected
                </h3>
                <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
                  Drag across the chart above to highlight a date window.
                  Annotation cards for that range will appear here.
                </p>
              </CardContent>
            </Card>
          }
        </section>
      </main>
    </div>);

}