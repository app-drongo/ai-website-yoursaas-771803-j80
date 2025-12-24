'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Play, Zap, TrendingUp, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Transform Your Business Operations with AI-Powered Automation',
  subtitle:
    'Boost productivity by 300% with our intelligent workflow automation platform. Connect your tools, automate repetitive tasks, and focus on what matters most.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  trustText: 'Trusted by 10,000+ companies worldwide',
  features: ['AI-Powered Automation', 'Real-time Analytics', 'Seamless Integrations'],
  stats: [
    { label: 'Productivity Increase', value: '300%' },
    { label: 'Time Saved Daily', value: '4.5hrs' },
    { label: 'Happy Customers', value: '10K+' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Animated Background Motifs */}
      <div className="absolute inset-0 opacity-20">
        {/* Floating geometric shapes */}
        <div
          className="absolute w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse"
          style={{
            left: `${20 + mousePosition.x * 0.01}%`,
            top: `${10 + mousePosition.y * 0.01}%`,
            animationDelay: '0s',
          }}
        />
        <div
          className="absolute w-24 h-24 bg-accent/15 rounded-lg rotate-45 animate-bounce"
          style={{
            right: `${15 + mousePosition.x * 0.008}%`,
            top: `${30 + mousePosition.y * 0.012}%`,
            animationDelay: '1s',
          }}
        />
        <div
          className="absolute w-40 h-40 bg-secondary/10 rounded-full blur-2xl animate-pulse"
          style={{
            left: `${60 + mousePosition.x * 0.005}%`,
            bottom: `${20 + mousePosition.y * 0.008}%`,
            animationDelay: '2s',
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span
                data-editable="title"
                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              >
                {config.title}
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                <Play className="mr-2 h-5 w-5" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Trust Indicator */}
            <p className="text-sm text-muted-foreground mb-16">
              <span data-editable="trustText">{config.trustText}</span>
            </p>
          </div>

          {/* Features Grid */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:bg-accent/50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    {idx === 0 && <Zap className="h-8 w-8 text-primary" />}
                    {idx === 1 && <TrendingUp className="h-8 w-8 text-primary" />}
                    {idx === 2 && <Users className="h-8 w-8 text-primary" />}
                  </div>
                  <h3 className="font-semibold text-lg">
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-8 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {config.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-muted/50 text-muted-foreground rounded-lg p-6 hover:bg-accent/20 transition-all duration-300"
              >
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-sm font-medium">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
