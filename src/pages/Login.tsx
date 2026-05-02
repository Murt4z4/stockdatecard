import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'../components/ui/Card';
import { AppHeader } from '../components/AppHeader';
import { useAuth } from '../lib/auth';
import { pageView } from '../lib/analytics';
import { LineChart } from 'lucide-react';
export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    pageView('/login');
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim()) return setError('Email is required');
    if (!password) return setError('Password is required');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-background">
              <LineChart className="h-5 w-5" />
            </div>
            <h1 className="font-heading text-2xl font-semibold">
              Welcome back
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Log in to continue to your dashboard.
            </p>
          </div>

          <Card>
            <CardHeader className="sr-only">
              <CardTitle>Log in</CardTitle>
              <CardDescription>Enter your credentials</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting} />
                  
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={submitting} />
                  
                </div>
                {error &&
                <div
                  role="alert"
                  className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  
                    {error}
                  </div>
                }
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? 'Logging in...' : 'Log in'}
                </Button>
              </form>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Mock auth — any email/password works for the demo.
              </p>
            </CardContent>
          </Card>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{' '}
            <Link
              to="/signup"
              className="font-medium text-foreground underline-offset-4 hover:underline">
              
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>);

}