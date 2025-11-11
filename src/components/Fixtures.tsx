import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Fixtures = () => {
  const pastGames = [
    {
      date: "2025-10-15",
      homeTeam: "Bushtrackers",
      awayTeam: "Meru Spikers",
      homeScore: 3,
      awayScore: 1,
      venue: "Meru Sports Complex",
    },
    {
      date: "2025-10-08",
      homeTeam: "Isiolo Strikers",
      awayTeam: "Bushtrackers",
      homeScore: 2,
      awayScore: 3,
      venue: "Isiolo Stadium",
    },
    {
      date: "2025-09-25",
      homeTeam: "Bushtrackers",
      awayTeam: "Samburu Warriors",
      homeScore: 3,
      awayScore: 0,
      venue: "Meru National Park Court",
    },
  ];

  const upcomingGames = [
    {
      date: "2025-11-20",
      time: "15:00",
      homeTeam: "Bushtrackers",
      awayTeam: "Laikipia Lions",
      venue: "Meru Sports Complex",
    },
    {
      date: "2025-11-28",
      time: "14:00",
      homeTeam: "Embu Eagles",
      awayTeam: "Bushtrackers",
      venue: "Embu County Stadium",
    },
    {
      date: "2025-12-05",
      time: "16:00",
      homeTeam: "Bushtrackers",
      awayTeam: "Tharaka Nithi Thunder",
      venue: "Meru National Park Court",
    },
  ];

  return (
    <section id="fixtures" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Fixtures & Results
          </h2>
          <p className="text-xl text-muted-foreground">
            Follow our journey on the court
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Past Games */}
          <Card className="bg-card animate-fade-in">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="text-2xl">Recent Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {pastGames.map((game, index) => (
                <div key={index} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    {game.date}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-right">
                      <span className={game.homeTeam === "Bushtrackers" ? "font-bold text-primary" : ""}>
                        {game.homeTeam}
                      </span>
                    </div>
                    <div className="px-6">
                      <Badge
                        variant={
                          game.homeTeam === "Bushtrackers" && game.homeScore > game.awayScore
                            ? "default"
                            : game.awayTeam === "Bushtrackers" &&
                              game.awayScore > game.homeScore
                            ? "default"
                            : "secondary"
                        }
                        className="text-lg font-bold"
                      >
                        {game.homeScore} - {game.awayScore}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <span className={game.awayTeam === "Bushtrackers" ? "font-bold text-primary" : ""}>
                        {game.awayTeam}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <MapPin className="h-4 w-4" />
                    {game.venue}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Games */}
          <Card className="bg-card animate-fade-in">
            <CardHeader className="bg-secondary text-secondary-foreground">
              <CardTitle className="text-2xl">Upcoming Matches</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              {upcomingGames.map((game, index) => (
                <div key={index} className="border-b border-border pb-4 last:border-0">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    {game.date}
                    <Badge variant="outline" className="ml-2">
                      {game.time}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-right">
                      <span className={game.homeTeam === "Bushtrackers" ? "font-bold text-primary" : ""}>
                        {game.homeTeam}
                      </span>
                    </div>
                    <div className="px-6">
                      <Badge variant="outline" className="text-lg font-bold">
                        VS
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <span className={game.awayTeam === "Bushtrackers" ? "font-bold text-primary" : ""}>
                        {game.awayTeam}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <MapPin className="h-4 w-4" />
                    {game.venue}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Fixtures;
