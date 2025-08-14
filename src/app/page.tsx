'use client';

import React, { useEffect, useRef } from 'react';
import { Sparkles, Zap, TrendingUp, DollarSign, Users, Rocket, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MysticBackground from '@/components/ui/mystic-background';
import FloatingParticles from '@/components/ui/floating-particles';
import GlowText from '@/components/ui/glow-text';
import MysticalLogo from '@/components/ui/mystical-logo';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero section animations
    if (heroRef.current) {
      const tl = gsap.timeline();
      tl.from(heroRef.current.querySelector('.hero-title'), {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out'
      })
      .from(heroRef.current.querySelector('.hero-subtitle'), {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
      }, '-=1')
      .from(heroRef.current.querySelector('.hero-description'), {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.8')
      .from(heroRef.current.querySelector('.hero-cta'), {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)'
      }, '-=0.5');
    }

    // No complex animations - just clean hover effects
    // Cleanup any existing ScrollTriggers on unmount
    return () => {
      if (typeof window !== 'undefined') {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      }
    };
  }, []);

  const validationAspects = [
    {
      icon: Sparkles,
      title: 'Uniqueness',
      description: 'Stand out in crowded markets',
      color: 'purple' as const
    },
    {
      icon: Zap,
      title: 'Stickiness',
      description: 'Long-term user retention',
      color: 'indigo' as const
    },
    {
      icon: TrendingUp,
      title: 'Growth Trends',
      description: 'Ride emerging waves',
      color: 'teal' as const
    },
    {
      icon: DollarSign,
      title: 'Pricing Potential',
      description: 'Sustainable revenue',
      color: 'emerald' as const
    },
    {
      icon: Users,
      title: 'Upsell Opportunities',
      description: 'Maximize profits',
      color: 'blue' as const
    },
    {
      icon: Rocket,
      title: 'Customer Power',
      description: 'Ensure affordability',
      color: 'purple' as const
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MysticBackground />
      <FloatingParticles />
      
      {/* Floating Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between bg-card/40 backdrop-blur-lg border border-border/40 rounded-2xl px-6 py-3">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <MysticalLogo className="w-10 h-10" />
              <span className="text-xl font-bold">
                <GlowText glowColor="purple" intensity="medium">
                  BetaBae
                </GlowText>
              </span>
            </div>
            
            {/* Navigation Items */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#principles" className="text-muted-foreground hover:text-foreground transition-colors">
                Principles
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
            </div>
            
            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Try Now
              </Button>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative z-10 pt-60 pb-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="hero-title mb-6">
            <h1 className="text-6xl md:text-8xl font-bold mb-4">
              <GlowText glowColor="purple" intensity="high" animated>
                BetaBae
              </GlowText>
            </h1>
            <div className="hero-subtitle">
              <h2 className="text-2xl md:text-4xl font-semibold text-foreground/90">
                AI-Powered <GlowText glowColor="teal" intensity="medium">SaaS Idea Validator</GlowText>
              </h2>
            </div>
          </div>
          
          <div className="hero-description max-w-4xl mx-auto mb-12">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Transform your raw SaaS ideas into validated, actionable blueprints with just a few clicks. 
              Get precise scores across six critical principles, tailored improvement suggestions, 
              and comprehensive pricing templates—all powered by mystical AI intelligence.
            </p>
          </div>
          
          <div className="hero-cta">
            <Button 
              size="lg" 
              className="text-lg px-12 py-6 bg-gradient-to-r from-mystic-purple to-mystic-indigo hover:from-mystic-indigo hover:to-mystic-purple transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-mystic-purple/50"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Validating Ideas
            </Button>
          </div>
        </div>
      </section>

      {/* Validation Aspects Grid */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-bold mb-6">
              <GlowText glowColor="indigo" intensity="medium">
                Six Mystical Principles
              </GlowText>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI analyzes your SaaS idea across these critical dimensions, 
              providing scores out of 10 with actionable insights.
            </p>
          </div>
          
          <div ref={cardsRef} className="card-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {validationAspects.map((aspect, index) => {
              const Icon = aspect.icon;
              return (
                <Card key={index} className="relative overflow-hidden border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card/95 transition-all duration-500 ease-out group hover:scale-105 cursor-pointer transform-gpu hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:border-purple-500/80 card-glow">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${aspect.color === 'purple' ? 'from-mystic-purple to-mystic-indigo' : aspect.color === 'indigo' ? 'from-mystic-indigo to-mystic-blue' : aspect.color === 'teal' ? 'from-mystic-teal to-mystic-emerald' : aspect.color === 'emerald' ? 'from-mystic-emerald to-mystic-teal' : 'from-mystic-blue to-mystic-indigo'} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">
                          <GlowText glowColor={aspect.color} intensity="low">
                            {aspect.title}
                          </GlowText>
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground">
                      {aspect.description}
                    </CardDescription>
                  </CardContent>
                  
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-mystic-purple/10 to-mystic-indigo/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-3xl md:text-5xl font-bold mb-6">
              <GlowText glowColor="emerald" intensity="medium">
                How It Works
              </GlowText>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transform your raw idea into a validated SaaS blueprint in three simple steps
            </p>
          </div>
          
          <div ref={featuresRef} className="feature-container grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-mystic-purple to-mystic-indigo rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-mystic-purple to-mystic-indigo hidden md:block transform translate-x-8"></div>
              </div>
              <h4 className="text-xl font-semibold mb-4">
                <GlowText glowColor="purple" intensity="low">
                  Describe Your Idea
                </GlowText>
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Simply describe your SaaS concept in plain English. No technical jargon needed - just your vision and target audience.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-mystic-teal to-mystic-emerald rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <div className="absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-mystic-teal to-mystic-emerald hidden md:block transform translate-x-8"></div>
              </div>
              <h4 className="text-xl font-semibold mb-4">
                <GlowText glowColor="teal" intensity="low">
                  AI Analysis Magic
                </GlowText>
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Our mystical AI evaluates your idea across six critical dimensions, analyzing market potential and competitive landscape.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-mystic-indigo to-mystic-blue rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
              </div>
              <h4 className="text-xl font-semibold mb-4">
                <GlowText glowColor="indigo" intensity="low">
                  Get Your Blueprint
                </GlowText>
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Receive detailed scores, improvement suggestions, feature priorities, tech recommendations, and pricing strategies.
              </p>
            </div>
          </div>
          
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-6xl font-bold mb-8">
            <GlowText glowColor="purple" intensity="high" animated>
              Ready to Unleash the Magic?
            </GlowText>
          </h3>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Transform your vague SaaS ideas into polished, validated plans. 
            Save time, reduce risks, and spark your path to success.
          </p>
          <Button 
            size="lg" 
            className="text-xl px-16 py-8 bg-gradient-to-r from-mystic-purple via-mystic-indigo to-mystic-teal hover:from-mystic-teal hover:via-mystic-indigo hover:to-mystic-purple transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-mystic-purple/50 animate-shimmer bg-[length:200%_100%]"
          >
            <Rocket className="mr-3 h-6 w-6" />
            Start Your SaaS Journey
          </Button>
        </div>
      </section>
    </div>
  );
}
