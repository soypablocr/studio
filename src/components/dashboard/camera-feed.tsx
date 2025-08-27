
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Video, PlayCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

interface CameraFeedProps {
  name: string;
  status: "En línea" | "Fuera de línea" | "Advertencia";
  url: string; 
  aiHint: string;
  type: 'image' | 'video';
}

const getYoutubeEmbedUrl = (url: string, autoplay = true) => {
    if (!url) return null;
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
    if (!videoId) return null;
    const params = new URLSearchParams();
    if (autoplay) {
        params.set('autoplay', '1');
        params.set('mute', '1');
    }
    return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

const getYoutubeThumbnailUrl = (url: string) => {
    if (!url) return null;
    let videoId;
    try {
        const urlObj = new URL(url);
        if (urlObj.hostname === 'youtu.be') {
            videoId = urlObj.pathname.slice(1);
        } else if (urlObj.hostname.includes('youtube.com')) {
            videoId = urlObj.searchParams.get('v');
        }
    } catch (e) {
        console.error("Invalid YouTube URL:", e);
        return null;
    }
    return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null;
};


export function CameraFeed({ name, status, url, aiHint, type }: CameraFeedProps) {
    const { language } = useLanguage();
    const t = translations[language].components.cameraFeed;
  
  const statusVariant = {
    "En línea": "secondary",
    "Fuera de línea": "outline",
    "Advertencia": "destructive"
  } as const;

  const isYoutubeVideo = type === 'video' && url && (url.includes('youtube.com') || url.includes('youtu.be'));
  const embedUrl = isYoutubeVideo ? getYoutubeEmbedUrl(url) : null;
  const thumbnailUrl = isYoutubeVideo ? getYoutubeThumbnailUrl(url) : (type === 'image' ? url : null);


  return (
    <div className="relative w-full h-full aspect-video bg-muted">
        {type === 'image' && thumbnailUrl ? (
          <Image
              src={thumbnailUrl}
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
                    <p>{t.notAvailable}</p>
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
