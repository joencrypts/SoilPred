import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ImageUploader } from "@/components/ImageUploader";
import { DiagnosisDisplay, DiagnosisResult } from "@/components/DiagnosisDisplay";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [showUploader, setShowUploader] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const { toast } = useToast();

  // Sample diagnosis result for demonstration
  const sampleDiagnosis: DiagnosisResult = {
    status: "disease",
    diagnosis: "Your tomato plant shows signs of Early Blight (Alternaria solani). The characteristic symptoms include dark brown circular spots with concentric rings on the lower leaves, which gives them a 'target' appearance. The affected leaves may turn yellow around the spots and eventually die.",
    possibleCause: "Early Blight is caused by the fungus Alternaria solani. It typically develops during warm, humid weather conditions (24-29°C) with frequent rainfall or overhead irrigation. The fungus overwinters in infected plant debris and can spread through water splashes, wind, or contaminated tools.",
    recommendedSolution: [
      "Organic Treatment: Apply neem oil spray (2-3 tablespoons per gallon of water) every 7-10 days",
      "Chemical Treatment: Use copper-based fungicide or chlorothalonil following label instructions",
      "Remove and destroy all infected leaves immediately to prevent spread",
      "Improve air circulation by pruning dense foliage and increasing plant spacing",
      "Apply mulch around plants to prevent soil splash onto leaves"
    ],
    preventionTips: [
      "Practice crop rotation - avoid planting tomatoes in the same spot for 3-4 years",
      "Water plants at the base to keep foliage dry",
      "Use disease-resistant tomato varieties when available",
      "Remove plant debris at the end of the season",
      "Maintain proper spacing between plants for good air circulation"
    ],
    confidence: 92
  };

  const handleImageSelect = async (file: File) => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setDiagnosisResult(sampleDiagnosis);
      toast({
        title: "Analysis Complete",
        description: "Plant health diagnosis is ready",
      });
    }, 3000);
  };

  const handleNewAnalysis = () => {
    setDiagnosisResult(null);
    setShowUploader(true);
  };

  const handleGetStarted = () => {
    setShowUploader(true);
    // Smooth scroll to uploader
    setTimeout(() => {
      document.getElementById("uploader-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {!showUploader && !diagnosisResult && (
        <Hero onGetStarted={handleGetStarted} />
      )}
      
      {(showUploader || diagnosisResult) && (
        <div className="container mx-auto px-4 py-12">
          {!diagnosisResult ? (
            <div id="uploader-section" className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Upload Your Plant Image
                </h2>
                <p className="text-muted-foreground">
                  Take a clear photo of the affected leaf, stem, or fruit. 
                  Make sure the symptoms are clearly visible for accurate diagnosis.
                </p>
              </div>
              
              <ImageUploader
                onImageSelect={handleImageSelect}
                isAnalyzing={isAnalyzing}
              />
            </div>
          ) : (
            <DiagnosisDisplay
              result={diagnosisResult}
              onNewAnalysis={handleNewAnalysis}
            />
          )}
        </div>
      )}
      
      {/* Features Section */}
      {!showUploader && !diagnosisResult && (
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              How PlantDoc AI Helps Farmers
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">🌿</div>
                <h3 className="font-semibold text-foreground mb-2">Disease Detection</h3>
                <p className="text-sm text-muted-foreground">
                  Identify fungal, bacterial, and viral diseases affecting your crops
                </p>
              </div>
              
              <div className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">🐛</div>
                <h3 className="font-semibold text-foreground mb-2">Pest Identification</h3>
                <p className="text-sm text-muted-foreground">
                  Detect common pests and insects damaging your plants
                </p>
              </div>
              
              <div className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">💧</div>
                <h3 className="font-semibold text-foreground mb-2">Nutrient Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Identify nutrient deficiencies from leaf symptoms
                </p>
              </div>
              
              <div className="bg-background rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="font-semibold text-foreground mb-2">Mobile Friendly</h3>
                <p className="text-sm text-muted-foreground">
                  Use directly in the field from your smartphone
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;
