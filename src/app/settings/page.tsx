
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { sendTestAlert } from "@/ai/flows/send-test-alert";
import { Loader2, Trash2 } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { LanguageToggle } from "@/components/layout/language-toggle";


export default function SettingsPage() {
  const [isLoadingTest, setIsLoadingTest] = useState(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const { toast } = useToast();

  const [volcanicActivityInterval, setVolcanicActivityInterval] = useState<number>(60);
  const [avalancheRiskInterval, setAvalancheRiskInterval] = useState<number>(30);
  const [notificationsSuspended, setNotificationsSuspended] = useState(false);


  useEffect(() => {
    // Load settings from localStorage on component mount
    const storedEmails = localStorage.getItem("notification_emails");
    if (storedEmails) {
      setEmails(JSON.parse(storedEmails));
    } else {
      // Set default email if none are stored
      setEmails(["pablo.arce@outlook.com"]);
    }

    const storedVolcanicInterval = localStorage.getItem("volcanic_activity_interval");
    if (storedVolcanicInterval) {
        setVolcanicActivityInterval(JSON.parse(storedVolcanicInterval));
    }
    const storedAvalancheInterval = localStorage.getItem("avalanche_risk_interval");
    if (storedAvalancheInterval) {
        setAvalancheRiskInterval(JSON.parse(storedAvalancheInterval));
    }
    const storedSuspendedStatus = localStorage.getItem("notifications_suspended");
    if (storedSuspendedStatus) {
        setNotificationsSuspended(JSON.parse(storedSuspendedStatus));
    }

  }, []);

  useEffect(() => {
    // Save emails to localStorage whenever they change
    if (emails.length > 0) {
      localStorage.setItem("notification_emails", JSON.stringify(emails));
    } else {
      localStorage.removeItem("notification_emails");
    }
  }, [emails]);

  useEffect(() => {
    localStorage.setItem("notifications_suspended", JSON.stringify(notificationsSuspended));
  }, [notificationsSuspended]);


  const handleIntervalChange = (setter: React.Dispatch<React.SetStateAction<number>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setter(isNaN(value) ? 0 : value);
  };


  const handleSaveVolcanicInterval = () => {
    const intervalToSave = Math.max(10, volcanicActivityInterval);
    setVolcanicActivityInterval(intervalToSave);
    localStorage.setItem("volcanic_activity_interval", JSON.stringify(intervalToSave));
    toast({
        title: "Intervalo Guardado",
        description: `El intervalo de actividad volcánica se ha establecido en ${intervalToSave} segundos.`,
    });
  };
  
  const handleSaveAvalancheInterval = () => {
    const intervalToSave = Math.max(10, avalancheRiskInterval);
    setAvalancheRiskInterval(intervalToSave);
    localStorage.setItem("avalanche_risk_interval", JSON.stringify(intervalToSave));
    toast({
        title: "Intervalo Guardado",
        description: `El intervalo de riesgo de avalancha se ha establecido en ${intervalToSave} segundos.`,
    });
  };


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

      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Preferencias de Notificación</CardTitle>
            <CardDescription>Establece cómo recibes las alertas críticas.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow space-y-6">
             <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="suspend-notifications" className="font-semibold">Suspender Notificaciones</Label>
                    <p className="text-sm text-muted-foreground">
                        {notificationsSuspended ? "Las notificaciones automáticas están pausadas." : "Las notificaciones automáticas están activas."}
                    </p>
                </div>
                <Switch
                    id="suspend-notifications"
                    checked={notificationsSuspended}
                    onCheckedChange={setNotificationsSuspended}
                    aria-label="Suspender notificaciones"
                />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="email">Añadir Dirección de Correo</Label>
               <div className="flex gap-2">
                <Input id="email" type="email" placeholder="nuevo@correo.com" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && handleAddEmail()}
                />
                <Button onClick={handleAddEmail}>Añadir Correo</Button>
               </div>
            </div>
            <div className="space-y-2">
              <Label>Lista de Correos Registrados</Label>
              <Card className="overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Correo Electrónico</TableHead>
                            <TableHead className="text-right">Acción</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {emails.length > 0 ? (
                            emails.map(email => (
                                <TableRow key={email}>
                                    <TableCell className="font-medium">{email}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleRemoveEmail(email)}>
                                            <Trash2 className="w-4 h-4" />
                                            <span className="sr-only">Eliminar {email}</span>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={2} className="text-center text-muted-foreground">
                                    No hay correos registrados.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
              </Card>
            </div>
          </CardContent>
          <CardFooter className="mt-auto">
            <Button variant="outline" onClick={handleTestAlert} disabled={isLoadingTest || notificationsSuspended}>
              {isLoadingTest ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Enviar Alerta de Prueba
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Intervalos de Análisis</CardTitle>
                    <CardDescription>Define la frecuencia con la que el sistema busca nueva actividad.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="volcanic-interval">Intervalo de Actividad Volcánica (segundos)</Label>
                        <div className="flex gap-2">
                            <Input id="volcanic-interval" type="number" min="10" value={volcanicActivityInterval} onChange={handleIntervalChange(setVolcanicActivityInterval)} />
                            <Button onClick={handleSaveVolcanicInterval}>Guardar</Button>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="avalanche-interval">Intervalo de Riesgo de Avalancha (segundos)</Label>
                         <div className="flex gap-2">
                            <Input id="avalanche-interval" type="number" min="10" value={avalancheRiskInterval} onChange={handleIntervalChange(setAvalancheRiskInterval)} />
                            <Button onClick={handleSaveAvalancheInterval}>Guardar</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Idioma</CardTitle>
                    <CardDescription>Selecciona el idioma de la aplicación.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LanguageToggle />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Apariencia</CardTitle>
                    <CardDescription>Personaliza la apariencia de la aplicación.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="theme-toggle">Modo Claro / Oscuro</Label>
                        <ThemeToggle />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
