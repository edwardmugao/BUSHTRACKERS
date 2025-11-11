import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import lionLogo from "@/assets/lion-logo.jpg";
import elephantImage from "@/assets/Elefant.jpg"; // 🐘 Add your elephant image to src/assets/

const Sponsors = () => {
  return (
    <section id="sponsors" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Sponsors
          </h2>
          <p className="text-xl text-muted-foreground">
            Proud partners in conservation and community development
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Born Free Foundation */}
          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <img
                    src={lionLogo}
                    alt="Born Free Foundation"
                    className="w-32 h-32 rounded-full object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <h3 className="text-3xl font-bold text-primary">
                    Kenya Born Free
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    Born Free is a leading wildlife conservation charity, founded in 1984 by
                    Virginia McKenna and Bill Travers. In Kenya, Born Free works tirelessly
                    to protect wildlife and their habitats, while empowering local
                    communities through education and sustainable initiatives.
                  </p>
                  <p className="text-foreground leading-relaxed">
                    Through the Bushtrackers partnership, Born Free demonstrates that
                    conservation can be engaging, dynamic, and deeply connected to community
                    well-being. Together, we're creating a future where humans and wildlife
                    thrive side by side.
                  </p>
                  <Button
                    variant="outline"
                    className="group"
                    onClick={() => window.open("https://www.bornfree.org.uk/", "_blank")}
                  >
                    Visit Born Free
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Meru National Park */}
          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <img
                    src={elephantImage}
                    alt="Meru National Park"
                    className="w-32 h-32 rounded-full object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <h3 className="text-3xl font-bold text-primary">
                    Meru National Park
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    Meru National Park, managed by the Kenya Wildlife Service (KWS), is one
                    of Kenya’s most pristine and wildlife-rich reserves. Known for its
                    diverse habitats and thriving elephant populations, it plays a crucial
                    role in ecosystem conservation and sustainable tourism.
                  </p>
                  <p className="text-foreground leading-relaxed">
                    Our collaboration with Meru National Park strengthens Bushtrackers’
                    mission to foster wildlife education, conservation awareness, and
                    community involvement in protecting Kenya’s natural heritage.
                  </p>
                  <Button
                    variant="outline"
                    className="group"
                    onClick={() =>
                      window.open("https://www.kws.go.ke/meru-national-park", "_blank")
                    }
                  >
                    Visit Meru National Park
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
