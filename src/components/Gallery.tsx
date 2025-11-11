import { useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import teamTraining from "@/assets/ura.jpeg";
import teamTrainings from "@/assets/game.jpeg";
import conservation from "@/assets/team.jpeg";
import conservations from "@/assets/case.jpg";
import heroImage from "@/assets/hero-image.jpg";
import heroImages from "@/assets/images.jpeg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: teamTrainings,
      alt: "Team Training Session",
      caption: "Game Session At Ura Gate",
    },
    {
      src: conservations,
      alt: "Conservation Education",
      caption:"Inspiring local action for wildlife protection",
    },
    {
      src: heroImage,
      alt: "Volleyball at Sunset",
      caption: "Evening training in the savanna",
    },
    {
      src: teamTraining,
      alt: "Team Practice",
      caption: "Building teamwork and skills",
    },
    {
      src: conservation,
      alt: "Community Engagement",
      caption: "Connecting with local communities",
    },
    {
      src: heroImages,
      alt: "Sunset Game",
      caption: "Say No to Poaching, Yes to Animal Life",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-xl text-muted-foreground">
            Moments from the court and conservation field
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl cursor-pointer animate-scale-in shadow-md hover:shadow-xl transition-all"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <p className="text-primary-foreground font-semibold">
                  {image.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-transparent border-0">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 bg-background/80 rounded-full p-2 hover:bg-background transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          {selectedImage && (
            <img src={selectedImage} alt="Gallery image" className="w-full h-auto rounded-lg" />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
