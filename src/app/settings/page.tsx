
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { useVolcanoes, type Volcano, type Camera } from "@/context/volcanoes-context";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


export default function SettingsPage() {
  const [consensus, setConsensus] = useState(3);
  const [confidence, setConfidence] = useState(85);
  const { volcanoes, setVolcanoes } = useVolcanoes();
  
  const [isVolcanoDialogOpen, setIsVolcanoDialogOpen] = useState(false);
  const [editingVolcano, setEditingVolcano] = useState<Volcano | null>(null);

  const [isCameraDialogOpen, setIsCameraDialogOpen] = useState(false);
  const [editingCamera, setEditingCamera] = useState<Partial<Camera> & { volcanoId: string } | null>(null);

  // Volcano handlers
  const handleAddVolcanoClick = () => {
    setEditingVolcano({ id: `volcano_${Date.now()}`, name: "", location: "", historicalContext: "", cameras: [] });
    setIsVolcanoDialogOpen(true);
  };

  const handleEditVolcanoClick = (volcano: Volcano) => {
    setEditingVolcano({ ...volcano });
    setIsVolcanoDialogOpen(true);
  };

  const handleSaveVolcano = () => {
    if (!editingVolcano) return;

    if (volcanoes.some(v => v.id === editingVolcano.id)) {
      setVolcanoes(volcanoes.map(v => v.id === editingVolcano.id ? editingVolcano : v));
    } else {
      setVolcanoes([...volcanoes, editingVolcano]);
    }
    setEditingVolcano(null);
    setIsVolcanoDialogOpen(false);
  };

  const handleDeleteVolcano = (volcanoId: string) => {
    setVolcanoes(volcanoes.filter(v => v.id !== volcanoId));
  }

  // Camera handlers
  const handleAddCameraClick = (volcanoId: string) => {
    setEditingCamera({ volcanoId, id: `cam_${Date.now()}`, name: "", url: "", status: "En línea", type: "image" });
    setIsCameraDialogOpen(true);
  };

  const handleEditCameraClick = (camera: Camera, volcanoId: string) => {
    setEditingCamera({ ...camera, volcanoId });
    setIsCameraDialogOpen(true);
  };

  const handleSaveCamera = () => {
    if (!editingCamera || !editingCamera.volcanoId) return;

    const { volcanoId, ...cameraToSave } = editingCamera;

    setVolcanoes(volcanoes.map(v => {
      if (v.id === volcanoId) {
        const existingCamera = v.cameras.find(c => c.id === cameraToSave.id);
        if (existingCamera) {
          // Update existing camera
          return { ...v, cameras: v.cameras.map(c => c.id === cameraToSave.id ? cameraToSave as Camera : c) };
        } else {
          // Add new camera
          return { ...v, cameras: [...v.cameras, cameraToSave as Camera] };
        }
      }
      return v;
    }));

    setEditingCamera(null);
    setIsCameraDialogOpen(false);
  };

  const handleDeleteCamera = (cameraId: string, volcanoId: string) => {
     setVolcanoes(volcanoes.map(v => {
      if (v.id === volcanoId) {
        return { ...v, cameras: v.cameras.filter(c => c.id !== cameraId) };
      }
      return v;
    }));
  }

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
                <CardTitle>Gestión de Volcanes y Cámaras</CardTitle>
                <CardDescription>Añade, edita o elimina volcanes y sus fuentes de cámara asociadas.</CardDescription>
            </div>
            <Button onClick={handleAddVolcanoClick}>
              <PlusCircle className="mr-2"/>
              Añadir Volcán
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {volcanoes.map(volcano => (
                <AccordionItem value={volcano.id} key={volcano.id}>
                    <AccordionTrigger>
                        <div className="flex items-center justify-between w-full pr-4">
                            <div className="text-left">
                                <p className="text-lg font-semibold">{volcano.name}</p>
                                <p className="text-sm text-muted-foreground">{volcano.location}</p>
                            </div>
                            <div>
                                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleEditVolcanoClick(volcano); }}>
                                    <Pencil className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleDeleteVolcano(volcano.id)}}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-2">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">Cámaras</h4>
                            <Button variant="outline" size="sm" onClick={() => handleAddCameraClick(volcano.id)}>
                                <PlusCircle className="mr-2 h-4 w-4"/>
                                Añadir Cámara
                            </Button>
                        </div>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nombre</TableHead>
                                    <TableHead>URL</TableHead>
                                    <TableHead>Tipo</TableHead>
                                    <TableHead>Estado</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {volcano.cameras.map((camera) => (
                                    <TableRow key={camera.id}>
                                    <TableCell className="font-medium">{camera.name}</TableCell>
                                    <TableCell className="font-mono text-sm text-muted-foreground max-w-xs truncate">{camera.url}</TableCell>
                                    <TableCell><Badge variant="outline" className="capitalize">{camera.type}</Badge></TableCell>
                                    <TableCell>
                                        <Badge variant={camera.status === 'En línea' ? 'secondary' : 'outline'}>
                                        {camera.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" onClick={() => handleEditCameraClick(camera, volcano.id)}>
                                            <Pencil className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteCamera(camera.id, volcano.id)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                    </TableRow>
                                ))}
                                {volcano.cameras.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-muted-foreground">No hay cámaras para este volcán.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
      
      {/* Volcano Dialog */}
      <Dialog open={isVolcanoDialogOpen} onOpenChange={setIsVolcanoDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingVolcano?.id.startsWith('volcano_') ? 'Añadir Nuevo Volcán' : 'Editar Volcán'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="volcano-name" className="text-right">Nombre</Label>
                <Input id="volcano-name" value={editingVolcano?.name || ''} onChange={(e) => setEditingVolcano(v => v ? {...v, name: e.target.value} : null)} className="col-span-3"/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="volcano-location" className="text-right">Ubicación</Label>
                <Input id="volcano-location" value={editingVolcano?.location || ''} onChange={(e) => setEditingVolcano(v => v ? {...v, location: e.target.value} : null)} className="col-span-3"/>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="volcano-context" className="text-right">Contexto</Label>
                <Input id="volcano-context" value={editingVolcano?.historicalContext || ''} onChange={(e) => setEditingVolcano(v => v ? {...v, historicalContext: e.target.value} : null)} className="col-span-3"/>
              </div>
            </div>
            <DialogFooter>
                <Button variant="secondary" onClick={() => setIsVolcanoDialogOpen(false)}>Cancelar</Button>
                <Button onClick={handleSaveVolcano}>Guardar Volcán</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Camera Dialog */}
        <Dialog open={isCameraDialogOpen} onOpenChange={setIsCameraDialogOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingCamera?.id.startsWith('cam_') ? 'Añadir Nueva Cámara' : 'Editar Cámara'}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="camera-name" className="text-right">Nombre</Label>
                        <Input id="camera-name" value={editingCamera?.name || ''} onChange={(e) => setEditingCamera(c => c ? {...c, name: e.target.value} : null)} className="col-span-3"/>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="camera-url" className="text-right">URL</Label>
                        <Input id="camera-url" value={editingCamera?.url || ''} onChange={(e) => setEditingCamera(c => c ? {...c, url: e.target.value} : null)} className="col-span-3"/>
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="camera-type" className="text-right">Tipo</Label>
                        <Select
                            value={editingCamera?.type}
                            onValueChange={(value: 'image' | 'video') => setEditingCamera(c => c ? {...c, type: value} : null)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="image">Imagen</SelectItem>
                                <SelectItem value="video">Video</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="secondary" onClick={() => setIsCameraDialogOpen(false)}>Cancelar</Button>
                    <Button onClick={handleSaveCamera}>Guardar Cámara</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
}
