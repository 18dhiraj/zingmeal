"use client";

import React from 'react';
import Link from 'next/link';
import { Coins, LogIn, LogOut, Moon, UserRound } from 'lucide-react';
import { CurrencySelector } from '@/components/CurrencySelector';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

type SettingRowProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

// One setting = label and help text on the left, control on the right.
const SettingRow = ({ title, description, children }: SettingRowProps) => (
  <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
    <div className="min-w-0">
      <p className="text-sm font-medium leading-none">{title}</p>
      <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
    </div>
    <div className="shrink-0">{children}</div>
  </div>
);

type SectionProps = {
  id: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
};

const Section = ({ id, icon, title, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
    <div className="mb-3 flex items-center gap-2 text-muted-foreground">
      {icon}
      <h2 id={`${id}-heading`} className="text-sm font-semibold text-foreground">
        {title}
      </h2>
    </div>
    <div className="divide-y rounded-xl border bg-card text-card-foreground">
      {children}
    </div>
  </section>
);

const navItems = [
  { href: '#currency', label: 'Currency', icon: Coins },
  { href: '#appearance', label: 'Appearance', icon: Moon },
  { href: '#account', label: 'Account', icon: UserRound },
];

const SettingsPage = () => {
  const { toast } = useToast();
  const { user, logout } = useAuth();

  const handleDarkModeClick = () => {
    toast({
      title: 'Coming soon',
      description: "Dark mode isn't available yet, but we're working on it.",
    });
  };

  const initial = user?.email?.charAt(0).toUpperCase() ?? '?';

  return (
    <div className="container mx-auto max-w-5xl px-4 py-10 sm:py-14">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Choose how prices appear and manage your account.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-14">
        {/* Section navigation: sticky sidebar on desktop, horizontal strip on mobile */}
        <nav aria-label="Settings sections" className="md:sticky md:top-24 md:self-start">
          <ul className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:flex-col md:overflow-visible md:pb-0">
            {navItems.map(({ href, label, icon: Icon }) => (
              <li key={href} className="shrink-0">
                <a
                  href={href}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-10">
          <Section id="currency" icon={<Coins className="h-4 w-4" aria-hidden="true" />} title="Currency">
            <SettingRow
              title="Display currency"
              description="Prices throughout the app are shown in this currency."
            >
              <CurrencySelector />
            </SettingRow>
          </Section>

          <Section id="appearance" icon={<Moon className="h-4 w-4" aria-hidden="true" />} title="Appearance">
            <SettingRow
              title="Dark mode"
              description="Switch to a darker color scheme that's easier on the eyes at night."
            >
              <Button variant="outline" onClick={handleDarkModeClick}>
                <Moon className="mr-2 h-4 w-4" aria-hidden="true" />
                Turn on dark mode
              </Button>
            </SettingRow>
          </Section>

          <Section id="account" icon={<UserRound className="h-4 w-4" aria-hidden="true" />} title="Account">
            {user ? (
              <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                    aria-hidden="true"
                  >
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-none">Signed in</p>
                    <p className="mt-1.5 truncate text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <Button variant="outline" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                  Log out
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium leading-none">You're not signed in</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Log in to manage your account.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" aria-hidden="true" />
                    Log in
                  </Link>
                </Button>
              </div>
            )}
          </Section>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;