import {
  Activity,
  AlertTriangle,
  Thermometer,
  Wind,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { CameraFeed } from "@/components/dashboard/camera-feed";
import { StatCard } from "@/components/dashboard/stat-card";
import { SummaryCard } from "@/components/dashboard/summary-card";

export default function DashboardPage() {
  const alerts = [
    {
      id: "1",
      type: "Anomalous Activity",
      details: "Elevated SO2 gas emissions detected.",
      time: "2 minutes ago",
      severity: "warning",
    },
    {
      id: "2",
      type: "Precursor",
      details: "Minor seismic tremors registered near crater.",
      time: "15 minutes ago",
      severity: "info",
    },
    {
      id: "3",
      type: "System",
      details: "Camera feed 'Crater Cam 1' restored.",
      time: "1 hour ago",
      severity: "default",
    },
  ];

  const cameraFeeds = [
    {
      name: "Irazú - Main Crater",
      status: "Online",
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "volcano crater",
    },
    {
      name: "Poás - North View",
      status: "Online",
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "volcano slope",
    },
    {
      name: "Turrialba - Thermal Cam",
      status: "Warning",
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "thermal volcano",
    },
    {
      name: "Poás - Drone Feed 1",
      status: "Offline",
      imageUrl: "https://placehold.co/600x400.png",
      aiHint: "volcano drone view",
    },
  ];

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Alert Level"
          value="Orange"
          description="Increased Unrest"
          icon={AlertTriangle}
          iconColorClass="text-accent"
        />
        <StatCard
          title="Seismic Activity"
          value="Moderate"
          description="3.2 MMI avg."
          icon={Activity}
        />
        <StatCard
          title="Gas Emissions (SO₂)"
          value="1,200 t/day"
          description="+15% since last hour"
          icon={Wind}
        />
        <StatCard
          title="Crater Temperature"
          value="350°C"
          description="Thermal anomaly detected"
          icon={Thermometer}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <div className="space-y-4 lg:col-span-4">
           <SummaryCard />
          <Card>
            <CardHeader>
              <CardTitle>Volcanic Activity Trend</CardTitle>
              <CardDescription>Last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <ActivityChart />
            </CardContent>
          </Card>
        </div>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>
              Latest system and activity notifications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {alerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell>
                      <div className="font-medium">{alert.type}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {alert.details}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={
                          alert.severity === "warning"
                            ? "destructive"
                            : "secondary"
                        }
                        className="capitalize"
                      >
                        {alert.severity}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="mb-4 text-2xl font-bold tracking-tight font-headline">
          Live Camera Feeds
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cameraFeeds.map((feed) => (
            <CameraFeed key={feed.name} {...feed} />
          ))}
        </div>
      </div>
    </div>
  );
}
