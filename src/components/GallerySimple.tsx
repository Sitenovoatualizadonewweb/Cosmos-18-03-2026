import { useState } from 'react';
import { X, Play } from 'lucide-react';

interface MediaItem {
  type: 'image' | 'video';
  url: string;
  alt: string;
  thumbnail?: string;
}

export default function GallerySimple() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const media: MediaItem[] = [
    { type: 'image', url: 'https://i.ibb.co/0jh3LMtc/5.jpg', alt: 'Galeria 1' },
    { type: 'image', url: 'https://i.ibb.co/ymxK7hHp/1.jpg', alt: 'Galeria 2' },
    { type: 'image', url: 'https://i.ibb.co/8gtHFtV2/2.jpg', alt: 'Galeria 3' },
    { type: 'image', url: 'https://i.postimg.cc/gkjYkqzk/1.jpg', alt: 'Galeria 4' },
    { type: 'image', url: 'https://i.ibb.co/4rTBkd0/3.jpg', alt: 'Galeria 5' },
    { type: 'image', url: 'https://i.postimg.cc/Y2brHyH4/2.jpg', alt: 'Galeria 6' },
    { type: 'image', url: 'https://i.ibb.co/ynzCj60m/4.jpg', alt: 'Galeria 7' },
    { type: 'image', url: 'https://i.postimg.cc/rFs8FCVw/3.jpg', alt: 'Galeria 8' },
    { type: 'video', url: 'https://res.cloudinary.com/dg2ajrwtk/video/upload/v1771968293/V%C3%ADdeo_cosmos_jo11yy.mp4', alt: 'Vídeo 1', thumbnail: 'https://i.ibb.co/XfCBzWph/capa.webp' },
  ];

  return (
    <section className="py-12 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#3f434b] mb-6">
            Momentos que Transformam
          </h2>
          <div className="w-24 h-1 bg-[#a50d1b] mx-auto rounded-full mb-4" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Vidas sendo transformadas através do futebol e inclusão social
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedMedia(item)}
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <>
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <video
                      src={item.url}
                      className="w-full h-full object-cover"
                      muted
                    />
                  )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-[#a50d1b] ml-1" />
                    </div>
                  </div>
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3f0003]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <button
            onClick={() => setSelectedMedia(null)}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            {selectedMedia.type === 'image' ? (
              <img
                src={selectedMedia.url}
                alt={selectedMedia.alt}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            ) : (
              <video
                src={selectedMedia.url}
                controls
                autoPlay
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
