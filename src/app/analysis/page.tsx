"use client";

import { useState } from "react";
import { detectVolcanicActivity, type DetectVolcanicActivityOutput } from "@/ai/flows/detect-volcanic-activity";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AnalysisPage() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<DetectVolcanicActivityOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalysis = async () => {
    if (!file || !previewUrl) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await detectVolcanicActivity({
        photoDataUri: previewUrl,
        historicalContext: "Recent seismic activity has been low. The volcano is known for phreatic eruptions with little warning.",
      });
      setResult(analysisResult);
    } catch (e) {
      setError("An error occurred during analysis. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Manual Analysis</h1>
        <p className="text-muted-foreground">Upload an image to detect volcanic activity using the AI model.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Image Upload</CardTitle>
            <CardDescription>Select a JPG, PNG, or WEBP file to analyze.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center overflow-hidden border-2 border-dashed rounded-lg aspect-video border-muted">
              {previewUrl ? (
                <Image src={previewUrl} alt="Image preview" width={500} height={281} className="object-contain w-full h-full" />
              ) : (
                <p className="text-muted-foreground">Image preview will appear here</p>
              )}
            </div>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
            />
            <Button onClick={handleAnalysis} disabled={!file || isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Run Analysis"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>AI-powered detection and classification.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!result && !isLoading && !error && (
              <div className="py-16 text-center text-muted-foreground">
                <p>Results will be displayed here after analysis.</p>
              </div>
            )}
            {isLoading && (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}
            {result && (
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold">Detected Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.ashPlume && <Badge variant="destructive">Ash Plume</Badge>}
                    {result.steamGas && <Badge>Steam/Gas</Badge>}
                    {result.lavaGlow && <Badge variant="destructive">Lava Glow</Badge>}
                    {result.ballisticFragment && <Badge variant="destructive">Ballistic Fragment</Badge>}
                    {!result.ashPlume && !result.steamGas && !result.lavaGlow && !result.ballisticFragment && (
                      <Badge variant="secondary">No significant features</Badge>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Volcanic State</h3>
                  <Badge className="text-base capitalize" variant={result.volcanicState === 'normal' ? 'secondary' : 'destructive'}>
                    {result.volcanicState.replace(/_/g, ' ')}
                  </Badge>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">AI Explanation</h3>
                  <p className="p-3 text-sm rounded-md bg-muted text-muted-foreground">{result.explanation}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
