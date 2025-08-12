"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";

type Camera = {
  id: string;
  name: string;
  url: string;
  status: string;
};

export default function SettingsPage() {
  const [consensus, setConsensus] = useState(3);
  const [confidence, setConfidence] = useState(85);
  const [cameras, setCameras] = useState<Camera[]>([
    { id: "cam1", name: "Irazú - Cráter Principal", url: "https://www.ovsicori.una.ac.cr/index.php/vulcanologia/camara-volcanes-2/camara-2-v-turrialba", status: "En línea" },
    { id: "cam2", name: "Poás - Vista Norte", url: "rtsp://...", status: "En línea" },
    { id: "cam3", name: "Turrialba - Cámara Térmica", url: "rtsp://...", status: "Fuera de línea" },
  ]);
  const [editingCamera, setEditingCamera] = useState<Camera | null>(null);

  const handleEditClick = (camera: Camera) => {
    setEditingCamera({ ...camera });
  };

  const handleSaveEdit = () => {
    if (editingCamera) {
      setCameras(cameras.map(c => c.id === editingCamera.id ? editingCamera : c));
      setEditingCamera(null);
    }
  };

  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Configuración</h1>
        <p className="text-muted-foreground">Gestiona las configuraciones de alerta y las preferencias del sistema.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Preferencias de Notificación</CardTitle>
            <CardDescription>Establece cómo recibes las alertas críticas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Dirección de Correo Electrónico</Label>
              <Input id="email" type="email" placeholder="tu@ejemplo.com" defaultValue="equipo-ops@volcanowatch.org" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sms">Número de SMS</Label>
              <Input id="sms" type="tel" placeholder="+15551234567" defaultValue="+15558675309" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="email-alerts" className="text-base">Alertas por Correo Electrónico</Label>
                <p className="text-sm text-muted-foreground">Recibe alertas para estados de 'Erupción' o 'Actividad Anómala'.</p>
              </div>
              <Switch id="email-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="sms-alerts" className="text-base">Alertas por SMS</Label>
                <p className="text-sm text-muted-foreground">Solo recibe SMS para alertas de estado de 'Erupción'.</p>
              </div>
              <Switch id="sms-alerts" />
            </div>
          </CardContent>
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

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
                <CardTitle>Gestión de Cámaras</CardTitle>
                <CardDescription>Añade, edita o elimina fuentes de cámara.</CardDescription>
            </div>
            <Button>Añadir Cámara</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>URL</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cameras.map((camera) => (
                <TableRow key={camera.id}>
                  <TableCell className="font-medium">{camera.name}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{camera.url}</TableCell>
                  <TableCell>
                    <Badge variant={camera.status === 'En línea' ? 'secondary' : 'outline'}>
                      {camera.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                       <DialogTrigger asChild>
                         <Button variant="ghost" size="icon" onClick={() => handleEditClick(camera)}>
                           <Pencil className="w-4 h-4" />
                           <span className="sr-only">Editar</span>
                         </Button>
                       </DialogTrigger>
                    </Dialog>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
                      <span className="sr-only">Eliminar</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {editingCamera && (
        <Dialog open={!!editingCamera} onOpenChange={(isOpen) => !isOpen && setEditingCamera(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Cámara</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="camera-name" className="text-right">
                  Nombre
                </Label>
                <Input
                  id="camera-name"
                  value={editingCamera.name}
                  onChange={(e) => setEditingCamera({ ...editingCamera, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="camera-url" className="text-right">
                  URL
                </Label>
                <Input
                  id="camera-url"
                  value={editingCamera.url}
                  onChange={(e) => setEditingCamera({ ...editingCamera, url: e.target.value })}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Cancelar
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button type="submit" onClick={handleSaveEdit}>Guardar Cambios</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
