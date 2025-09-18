import React from "react";
import { Leaf, Shield, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-sunrise">
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/5 to-background/20" />
      
      <div className="container relative mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-healthy/10 px-4 py-2 text-sm font-medium text-healthy">
            <Leaf className="h-4 w-4" />
            AI-Powered Plant Health Analysis
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Keep Your Crops{" "}
            <span className="text-primary">Healthy & Thriving</span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
            Upload a photo of your plant's leaf, stem, or fruit and get instant diagnosis 
            of diseases, pests, and nutrient deficiencies with expert treatment recommendations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button onClick={onGetStarted} size="lg" variant="default" className="group">
              Start Plant Analysis
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline">
              How It Works
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-full bg-primary/10 p-3">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Instant Results</h3>
              <p className="text-sm text-muted-foreground text-center">
                Get diagnosis in seconds
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-full bg-healthy/10 p-3">
                <Shield className="h-6 w-6 text-healthy" />
              </div>
              <h3 className="font-semibold text-foreground">Expert Solutions</h3>
              <p className="text-sm text-muted-foreground text-center">
                Organic & chemical treatments
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="rounded-full bg-soil/10 p-3">
                <Leaf className="h-6 w-6 text-soil" />
              </div>
              <h3 className="font-semibold text-foreground">Prevention Tips</h3>
              <p className="text-sm text-muted-foreground text-center">
                Keep crops healthy long-term
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}