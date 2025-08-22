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

  const isYoutubeVideo = type === 'video' && (imageUrl.includes('youtube.com') || imageUrl.includes('youtu.be'));

  const getYoutubeEmbedUrl = (url: string) => {
    let videoId;
    try {
      const urlObj = new URL(url);
      if (urlObj.hostname === 'youtu.be') {
        videoId = urlObj.pathname.slice(1);
      } else if (urlObj.hostname.includes('youtube.com')) {
        videoId = urlObj.searchParams.get('v');
      }
    } catch (error) {
        console.error("Invalid URL:", error);
        return null;
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1` : null;
  }

  const embedUrl = isYoutubeVideo ? getYoutubeEmbedUrl(imageUrl) : null;


  return (
    <div className="relative aspect-video bg-muted">
        {type === 'image' ? (
          <Image
              src={imageUrl}
              alt={`Cámara en vivo de ${name}`}
              fill
              className="object-cover"
              data-ai-hint={aiHint}
          />
        ) : (isYoutubeVideo && embedUrl ? (
          <iframe
            src={embedUrl}
            title={name}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        ) : (
            <div className="flex items-center justify-center w-full h-full">
                <div className="text-center text-muted-foreground">
                    <Video className="w-12 h-12 mx-auto mb-2" />
                    <p>No es una URL de YouTube válida.</p>
                </div>
            </div>
        ))}
        {status !== 'En línea' && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <p className="text-lg font-semibold text-white">{status}</p>
            </div>
        )}
    </div>
  );
}
