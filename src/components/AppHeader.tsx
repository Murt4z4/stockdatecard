import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LineChart, LogOut, User as UserIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { Avatar, AvatarFallback } from './ui/Avatar';
import { useAuth } from '../lib/auth';
export function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const initials = user?.name?.slice(0, 2).toUpperCase() ?? 'U';
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          to={user ? '/dashboard' : '/'}
          className="flex items-center gap-2">
          
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
            <LineChart className="h-4 w-4" />
          </div>
          <span className="font-heading text-base font-semibold tracking-tight">
            Tickline
          </span>
        </Link>

        {user ?
        <nav className="flex items-center gap-1">
            <NavLink
            to="/dashboard"
            className={({ isActive }) =>
            `rounded-md px-3 py-1.5 text-sm transition-colors ${isActive ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:text-foreground'}`
            }>
            
              Dashboard
            </NavLink>
            <NavLink
            to="/profile"
            className={({ isActive }) =>
            `rounded-md px-3 py-1.5 text-sm transition-colors ${isActive ? 'bg-secondary text-secondary-foreground' : 'text-muted-foreground hover:text-foreground'}`
            }>
            
              Profile
            </NavLink>
            <div className="mx-2 h-5 w-px bg-border" />
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-[11px]">
                {initials}
              </AvatarFallback>
            </Avatar>
            <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            aria-label="Log out">
            
              <LogOut className="h-4 w-4" />
            </Button>
          </nav> :

        <nav className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to="/signup">
                <UserIcon className="h-4 w-4" />
                Sign up
              </Link>
            </Button>
          </nav>
        }
      </div>
    </header>);

}