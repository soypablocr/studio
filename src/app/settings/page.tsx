
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { sendTestAlert } from "@/ai/flows/send-test-alert";
import { Loader2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const [consensus, setConsensus] = useState(3);
  const [confidence, setConfidence] = useState(85);
  const [isLoadingTest, setIsLoadingTest] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    // Load emails from localStorage on component mount
    const storedEmails = localStorage.getItem("notification_emails");
    if (storedEmails) {
      setEmails(JSON.parse(storedEmails));
    } else {
      // Set default email if none are stored
      setEmails(["pablo.arce@outlook.com"]);
    }
  }, []);

  useEffect(() => {
    // Save emails to localStorage whenever they change
    localStorage.setItem("notification_emails", JSON.stringify(emails));
  }, [emails]);

  const handleAddEmail = () => {
    if (newEmail && !emails.includes(newEmail) && /.+@.+\..+/.test(newEmail)) {
      setEmails([...emails, newEmail]);
      setNewEmail("");
    } else {
        toast({
            title: "Correo Inválido",
            description: "Por favor, introduce una dirección de correo válida y que no esté ya en la lista.",
            variant: "destructive"
        })
    }
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    setEmails(emails.filter((email) => email !== emailToRemove));
  };


  const handleTestAlert = async () => {
    setIsLoadingTest(true);
    try {
        if (emails.length === 0) {
            toast({
                title: "No hay correos",
                description: "Añade al menos una dirección de correo para enviar una alerta.",
                variant: "destructive"
            });
            return;
        }
        const result = await sendTestAlert({ emails: emails });
        toast({
            title: "Alerta de Prueba Enviada",
            description: result.message,
        });
    } catch (error: any) {
        toast({
            title: "Error",
            description: error.message || "No se pudo enviar el correo de prueba.",
            variant: "destructive"
        });
    } finally {
        setIsLoadingTest(false);
    }
  }

  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Configuración</h1>
        <p className="text-muted-foreground">Gestiona las configuraciones de alerta y las preferencias del sistema.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col lg:col-span-2">
          <CardHeader>
            <CardTitle>Preferencias de Notificación</CardTitle>
            <CardDescription>Establece cómo recibes las alertas críticas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Direcciones de Correo Electrónico</Label>
               <div className="flex gap-2">
                <Input id="email" type="email" placeholder="nuevo@correo.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && handleAddEmail()}
                />
                <Button onClick={handleAddEmail}>Añadir Correo</Button>
               </div>
               <div className="flex flex-wrap gap-2 pt-2">
                    {emails.map(email => (
                        <Badge key={email} variant="secondary" className="flex items-center gap-1.5 pl-3 pr-1.5 py-1 text-sm">
                            {email}
                            <button onClick={() => handleRemoveEmail(email)} className="rounded-full hover:bg-muted-foreground/20 p-0.5">
                                <X className="w-3 h-3" />
                                <span className="sr-only">Eliminar {email}</span>
                            </button>
                        </Badge>
                    ))}
               </div>
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="periodic-report" className="text-base">Reporte Periódico por Correo</Label>
                <p className="text-sm text-muted-foreground">Recibe un resumen por correo del estado de los volcanes cada 8 horas.</p>
              </div>
              <Switch id="periodic-report" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                    <Label htmlFor="activity-alerts" className="text-base">Alertas de Actividad por Correo</Label>
                    <p className="text-sm text-muted-foreground">Recibe un correo si se detecta actividad anómala o una erupción.</p>
                </div>
                <Switch id="activity-alerts" defaultChecked />
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Button variant="outline" onClick={handleTestAlert} disabled={isLoadingTest}>
              {isLoadingTest ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Enviar Alerta de Prueba
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Umbrales de Alerta</CardTitle>
            <CardDescription>Ajusta la sensibilidad para activar las alertas.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-8">
            <div>
              <Label>Consenso Temporal</Label>
              <p className="mb-4 text-sm text-muted-foreground">Número de fotogramas consecutivos en los que se debe detectar una anomalía antes de que se active una alerta.</p>
              <div className="flex items-center gap-4">
                <Slider value={[consensus]} max={10} step={1} onValueChange={(v) => setConsensus(v[0])} />
                <span className="text-lg font-bold">{consensus}</span>
              </div>
            </div>
            <div>
              <Label>Umbral de Confianza</Label>
              <p className="mb-4 text-sm text-muted-foreground">Puntuación de confianza mínima de la IA para considerar válida una detección.</p>
              <div className="flex items-center gap-4">
                <Slider value={[confidence]} max={100} step={1} onValueChange={(v) => setConfidence(v[0])} />
                <span className="text-lg font-bold">{confidence}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
