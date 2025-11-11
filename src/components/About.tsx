import { Users, Shield, TrendingUp, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import conservationImage from "@/assets/team.jpeg";
import articleImage from "@/assets/article-1.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Bushtrackers
          </h2>
          <p className="text-xl text-muted-foreground">
            Where Sports Meet Conservation
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-3xl font-bold text-primary">
              Our Story
            </h3>
            <p className="text-foreground leading-relaxed">
              Bushtrackers Volleyball Team was born from a unique partnership between Kenya
              Born Free and Meru National Park. Our mission goes beyond the volleyball
              court—we're building bridges between communities and wildlife conservation.
            </p>
            <p className="text-foreground leading-relaxed">
              Through the power of sport, we engage youth and local communities, fostering a
              deep understanding of wildlife management and the importance of protecting our
              natural heritage. Every serve, every spike, every game is a step toward a
              brighter future for both people and wildlife.
            </p>
            <p className="text-foreground leading-relaxed">
              We believe that when communities understand and value their wildlife, they
              become the strongest guardians of conservation. Bushtrackers is more than a
              team—it's a movement.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg animate-scale-in max-w-md max-h-80 mx-auto">
            <img
              src={conservationImage}
              alt="Conservation education"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="pt-6 text-center space-y-3">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                Community Engagement
              </h4>
              <p className="text-muted-foreground text-sm">
                Building strong connections through sport and shared values
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="pt-6 text-center space-y-3">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                Wildlife Protection
              </h4>
              <p className="text-muted-foreground text-sm">
                Educating communities on conservation and wildlife management
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="pt-6 text-center space-y-3">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                Youth Empowerment
              </h4>
              <p className="text-muted-foreground text-sm">
                Developing future leaders through sports and education
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card hover:shadow-lg transition-shadow animate-fade-in">
            <CardContent className="pt-6 text-center space-y-3">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                Environmental Education
              </h4>
              <p className="text-muted-foreground text-sm">
                Teaching sustainable practices and wildlife awareness
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conservation Quote */}
        <div className="mt-20 text-center">
          <div className="inline-block p-4 bg-primary/10 rounded-2xl">
            <p className="text-2xl font-semibold text-primary italic">
              "Conservation through Community, Victory through Unity"
            </p>
          </div>
        </div>

        {/* Article Image */}
        <div className="mt-12 mx-auto max-w-4xl overflow-hidden rounded-lg shadow-lg">
          <img
            src={articleImage}
            alt="Article Image"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
