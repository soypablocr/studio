import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video } from "lucide-react";

interface CameraFeedProps {
  name: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
  imageUrl: string;
  aiHint: string;
  type: 'image' | 'video';
}

export function CameraFeed({ name, status, imageUrl, aiHint, type }: CameraFeedProps) {
  const statusVariant = {
    "En línea": "secondary",
    "Fuera de línea": "outline",
    "Advertencia": "destructive"
  } as const;

  const isYoutubeVideo = imageUrl.includes('youtube.com') || imageUrl.includes('youtu.be');

  const getYoutubeEmbedUrl = (url: string) => {
    let videoId;
    if (url.includes('youtube.com/watch')) {
      videoId = new URL(url).searchParams.get('v');
    } else if (url.includes('youtu.be')) {
      videoId = new URL(url).pathname.split('/')[1];
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  }

  const embedUrl = isYoutubeVideo ? getYoutubeEmbedUrl(imageUrl) : null;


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
            {type === 'image' && (
              <Image
                  src={imageUrl}
                  alt={`Cámara en vivo de ${name}`}
                  layout="fill"
                  className="object-cover"
                  data-ai-hint={aiHint}
              />
            )}
            {type === 'video' && embedUrl && (
              <iframe
                src={embedUrl}
                title={name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            )}
            {type === 'video' && !embedUrl && (
                <div className="flex items-center justify-center w-full h-full bg-muted">
                    <div className="text-center text-muted-foreground">
                        <Video className="w-12 h-12 mx-auto mb-2" />
                        <p>No es una URL de YouTube válida.</p>
                    </div>
                </div>
            )}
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
