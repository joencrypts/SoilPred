import React from "react";
import {
  AlertCircle,
  CheckCircle,
  XCircle,
  Droplets,
  Bug,
  Leaf,
  Shield,
  Sprout,
  AlertTriangle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface DiagnosisResult {
  status: "healthy" | "warning" | "disease";
  diagnosis: string;
  possibleCause: string;
  recommendedSolution: string[];
  preventionTips: string[];
  confidence?: number;
}

interface DiagnosisDisplayProps {
  result: DiagnosisResult;
  onNewAnalysis?: () => void;
}

export function DiagnosisDisplay({ result, onNewAnalysis }: DiagnosisDisplayProps) {
  const getStatusIcon = () => {
    switch (result.status) {
      case "healthy":
        return <CheckCircle className="h-8 w-8 text-healthy" />;
      case "warning":
        return <AlertTriangle className="h-8 w-8 text-warning" />;
      case "disease":
        return <XCircle className="h-8 w-8 text-disease" />;
    }
  };

  const getStatusBadge = () => {
    switch (result.status) {
      case "healthy":
        return <Badge className="bg-healthy text-healthy-foreground">Healthy Plant</Badge>;
      case "warning":
        return <Badge className="bg-warning text-warning-foreground">Needs Attention</Badge>;
      case "disease":
        return <Badge className="bg-disease text-disease-foreground">Disease Detected</Badge>;
    }
  };

  const getStatusClass = () => {
    switch (result.status) {
      case "healthy":
        return "border-healthy/20 bg-healthy/5";
      case "warning":
        return "border-warning/20 bg-warning/5";
      case "disease":
        return "border-disease/20 bg-disease/5";
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Status Header */}
      <Card className={cn("p-6 border-2", getStatusClass())}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {getStatusIcon()}
            <div>
              <h2 className="text-2xl font-bold text-foreground">Analysis Complete</h2>
              <p className="text-muted-foreground">
                {result.confidence && `Confidence: ${result.confidence}%`}
              </p>
            </div>
          </div>
          {getStatusBadge()}
        </div>
      </Card>

      {/* Diagnosis Section */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <Leaf className="h-5 w-5 text-primary mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">Diagnosis</h3>
            <p className="text-foreground/90 leading-relaxed">{result.diagnosis}</p>
          </div>
        </div>
      </Card>

      {/* Possible Cause Section */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <Bug className="h-5 w-5 text-warning mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">Possible Cause</h3>
            <p className="text-foreground/90 leading-relaxed">{result.possibleCause}</p>
          </div>
        </div>
      </Card>

      {/* Recommended Solutions */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <Droplets className="h-5 w-5 text-primary mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-3">Recommended Solutions</h3>
            <ul className="space-y-2">
              {result.recommendedSolution.map((solution, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-foreground/90">{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Prevention Tips */}
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <Shield className="h-5 w-5 text-healthy mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-3">Prevention Tips</h3>
            <ul className="space-y-2">
              {result.preventionTips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Sprout className="h-4 w-4 text-healthy mt-1" />
                  <span className="text-foreground/90">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <Button onClick={onNewAnalysis} variant="default" size="lg">
          Analyze Another Plant
        </Button>
        <Button variant="outline" size="lg">
          Save Report
        </Button>
        <Button variant="outline" size="lg">
          Share with Expert
        </Button>
      </div>
    </div>
  );
}