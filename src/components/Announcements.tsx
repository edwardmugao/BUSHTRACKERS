import { Megaphone, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Announcements = () => {
  const announcements = [
    {
      date: "2025-11-08",
      title: "New Conservation Workshop Series",
      content:
        "Join us for a series of wildlife conservation workshops starting this month. Learn about elephant corridors, predator-prey dynamics, and community-led conservation initiatives.",
      type: "Education",
    },
    {
      date: "2025-11-05",
      title: "Team Trials Open",
      content:
        "Bushtrackers is looking for talented volleyball players! Trials will be held at Meru Sports Complex every Saturday. Bring your passion for sports and conservation.",
      type: "Team News",
    },
    {
      date: "2025-10-28",
      title: "Born Free Partnership Anniversary",
      content:
        "Celebrating 2 years of partnership with Kenya Born Free! Together, we've reached over 5,000 community members with conservation education through sports.",
      type: "Milestone",
    },
    {
      date: "2025-10-20",
      title: "Community Clean-up Day",
      content:
        "Join Bushtrackers and Meru National Park for a community clean-up day. Let's keep our environment pristine for both people and wildlife. Refreshments provided!",
      type: "Event",
    },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Education":
        return "bg-primary text-primary-foreground";
      case "Team News":
        return "bg-secondary text-secondary-foreground";
      case "Milestone":
        return "bg-accent text-accent-foreground";
      case "Event":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section id="announcements" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Megaphone className="h-10 w-10 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Announcements
            </h2>
          </div>
          <p className="text-xl text-muted-foreground">
            Stay updated with the latest news and events
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {announcements.map((announcement, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className={getTypeColor(announcement.type)}>
                    {announcement.type}
                  </Badge>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {announcement.date}
                  </div>
                </div>
                <CardTitle className="text-xl text-foreground">
                  {announcement.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                {announcement.content}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Announcements;
