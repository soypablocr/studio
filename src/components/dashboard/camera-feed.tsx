import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CameraFeedProps {
  name: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
  imageUrl: string;
  aiHint: string;
}

export function CameraFeed({ name, status, imageUrl, aiHint }: CameraFeedProps) {
  const statusVariant = {
    "En línea": "secondary",
    "Fuera de línea": "outline",
    "Advertencia": "destructive"
  } as const;


  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between p-4">
        <CardTitle className="text-base font-medium leading-none">{name}</CardTitle>
        <Badge variant={statusVariant[status]} className="capitalize">
            {status}
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-video">
            <Image
                src={imageUrl}
                alt={`Cámara en vivo de ${name}`}
                layout="fill"
                className="object-cover"
                data-ai-hint={aiHint}
            />
            {status !== 'En línea' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <p className="text-lg font-semibold text-white">{status}</p>
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
