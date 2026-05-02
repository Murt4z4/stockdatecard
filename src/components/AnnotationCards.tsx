import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription } from
'./ui/Card';
import { Badge } from './ui/Badge';
import { FileText, Newspaper, TrendingUp, Sparkles } from 'lucide-react';
import type { DateRange } from './StockChart';
interface Props {
  range: DateRange;
  symbol: string;
}
function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
export function AnnotationCards({ range, symbol }: Props) {
  const change = range.endPrice - range.startPrice;
  const pct = change / range.startPrice * 100;
  const days = range.endIndex - range.startIndex;
  const positive = change >= 0;
  // Placeholder annotations — backend will replace with real analysis
  const placeholders = [
  {
    icon: Newspaper,
    type: 'News',
    title: 'Sample news event',
    body: 'Placeholder for news annotations detected in this window. Real headlines, sources, and sentiment will appear here.'
  },
  {
    icon: TrendingUp,
    type: 'Signal',
    title: 'Technical pattern',
    body: 'Placeholder for technical indicators (RSI shifts, moving-average crossovers, volume anomalies) tied to this range.'
  },
  {
    icon: FileText,
    type: 'Filing',
    title: 'Company filing',
    body: 'Placeholder for SEC filings, earnings releases, or insider transactions occurring in the selected window.'
  }];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Range summary
          </CardTitle>
          <CardDescription>
            {fmtDate(range.startDate)} → {fmtDate(range.endDate)} · {days} days
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 font-mono text-sm">
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Start
            </div>
            <div className="mt-1 text-base font-semibold">
              ${range.startPrice.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              End
            </div>
            <div className="mt-1 text-base font-semibold">
              ${range.endPrice.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Change
            </div>
            <div
              className={`mt-1 text-base font-semibold ${positive ? 'text-emerald-600 dark:text-emerald-500' : 'text-red-600 dark:text-red-500'}`}>
              
              {positive ? '+' : ''}
              {change.toFixed(2)} ({positive ? '+' : ''}
              {pct.toFixed(2)}%)
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {placeholders.map((p, i) => {
          const Icon = p.icon;
          return (
            <Card
              key={i}
              className="transition-colors hover:border-foreground/30">
              
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-secondary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase tracking-wider">
                    
                    {p.type}
                  </Badge>
                </div>
                <CardTitle className="mt-3 text-base">{p.title}</CardTitle>
                <CardDescription className="text-xs">
                  {symbol} · {fmtDate(range.startDate)} –{' '}
                  {fmtDate(range.endDate)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </CardContent>
            </Card>);

        })}
      </div>
    </div>);

}