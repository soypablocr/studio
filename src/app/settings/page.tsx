"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const [consensus, setConsensus] = useState(3);
  const [confidence, setConfidence] = useState(85);

  const cameras = [
    { id: "cam1", name: "Irazú - Main Crater", url: "rtsp://...", status: "Online" },
    { id: "cam2", name: "Poás - North View", url: "rtsp://...", status: "Online" },
    { id: "cam3", name: "Turrialba - Thermal Cam", url: "rtsp://...", status: "Offline" },
  ];

  return (
    <div className="container p-4 mx-auto space-y-8 md:p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
        <p className="text-muted-foreground">Manage alert configurations and system preferences.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Set how you receive critical alerts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="you@example.com" defaultValue="ops-team@volcanowatch.org" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sms">SMS Number</Label>
              <Input id="sms" type="tel" placeholder="+15551234567" defaultValue="+15558675309" />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="email-alerts" className="text-base">Email Alerts</Label>
                <p className="text-sm text-muted-foreground">Receive alerts for 'Eruption' or 'Anomalous Activity' states.</p>
              </div>
              <Switch id="email-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="sms-alerts" className="text-base">SMS Alerts</Label>
                <p className="text-sm text-muted-foreground">Only receive SMS for 'Eruption' state alerts.</p>
              </div>
              <Switch id="sms-alerts" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Alert Thresholds</CardTitle>
            <CardDescription>Adjust the sensitivity for triggering alerts.</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-8">
            <div>
              <Label>Temporal Consensus</Label>
              <p className="mb-4 text-sm text-muted-foreground">Number of consecutive frames an anomaly must be detected before an alert is triggered.</p>
              <div className="flex items-center gap-4">
                <Slider value={[consensus]} max={10} step={1} onValueChange={(v) => setConsensus(v[0])} />
                <span className="text-lg font-bold">{consensus}</span>
              </div>
            </div>
            <div>
              <Label>Confidence Threshold</Label>
              <p className="mb-4 text-sm text-muted-foreground">Minimum AI confidence score to consider a detection valid.</p>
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
                <CardTitle>Camera Feed Management</CardTitle>
                <CardDescription>Add, edit, or remove camera sources.</CardDescription>
            </div>
            <Button>Add Camera</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>URL</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cameras.map((camera) => (
                <TableRow key={camera.id}>
                  <TableCell className="font-medium">{camera.name}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{camera.url}</TableCell>
                  <TableCell>
                    <Badge variant={camera.status === 'Online' ? 'secondary' : 'outline'}>
                      {camera.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
