import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import lionLogo from "@/assets/home.jpeg";
import * as htmlToImage from "html-to-image";

interface RequestData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  venue: string;
  message: string;
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<RequestData | null>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
    const date = (form.elements.namedItem("fixtureDate") as HTMLInputElement).value;
    const time = (form.elements.namedItem("fixtureTime") as HTMLInputElement).value;
    const venue = (form.elements.namedItem("venue") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const requestData: RequestData = { name, email, phone, date, time, venue, message };
    setSubmittedRequest(requestData);

    // Optionally send to your WhatsApp number
    const whatsappText = encodeURIComponent(
      `🏐 Game Request 🏐\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nVenue: ${venue}\nMessage: ${message}`
    );
    window.open(`https://wa.me/254746902651?text=${whatsappText}`, "_blank");

    setIsFormVisible(false);
    form.reset();
  };

  const shareBanner = async () => {
    if (!bannerRef.current) return;

    try {
      const dataUrl = await htmlToImage.toPng(bannerRef.current, { backgroundColor: null });
      // Open WhatsApp Web with image (requires manual download on mobile)
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = "game-request.png";
      link.click();
      alert("Banner image downloaded. You can now share it on WhatsApp!");
    } catch (err) {
      console.error("Error generating image", err);
    }
  };

  const menuSections = ["home", "about", "fixtures", "announcements", "gallery", "contact"];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm shadow-md">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <img
              src={lionLogo}
              alt="Bushtrackers Logo"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">BUSHTRACKERS</span>
              <span className="text-xs text-muted-foreground">We Serve to Conserve</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuSections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-foreground hover:text-primary transition-colors"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
            <button
              onClick={() => setIsFormVisible(true)}
              className="text-foreground hover:text-primary transition-colors"
            >
              Request a Game
            </button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 animate-fade-in">
            {menuSections.map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
            <button
              onClick={() => setIsFormVisible(true)}
              className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
            >
              Request a Game
            </button>
          </div>
        )}
      </header>

      {/* Request Game Form */}
      {isFormVisible && (
        <section className="py-20 bg-muted mt-24">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">
              Request a Game
            </h2>
            <form
              onSubmit={handleSubmit}
              className="space-y-6 bg-card p-8 rounded-xl shadow-lg"
            >
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="Your Phone Number"
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
              </div>

              {/* Fixture Date, Time, Venue */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="fixtureDate" className="block text-sm font-medium text-foreground">
                    Preferred Fixture Date
                  </label>
                  <input
                    type="date"
                    id="fixtureDate"
                    name="fixtureDate"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                </div>

                <div>
                  <label htmlFor="fixtureTime" className="block text-sm font-medium text-foreground">
                    Preferred Fixture Time
                  </label>
                  <input
                    type="time"
                    id="fixtureTime"
                    name="fixtureTime"
                    required
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                </div>

                <div>
                  <label htmlFor="venue" className="block text-sm font-medium text-foreground">
                    Preferred Venue
                  </label>
                  <input
                    type="text"
                    id="venue"
                    name="venue"
                    required
                    placeholder="Enter the venue location"
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                  />
                </div>
              </div>

              {/* Additional Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Any additional details..."
                  className="mt-1 block w-full rounded-md border border-gray-300 p-2"
                />
              </div>

              {/* Submit & Cancel Buttons */}
              <div className="flex gap-4 justify-center">
                <button
                  type="submit"
                  className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Submit Request
                </button>
                <button
                  type="button"
                  onClick={() => setIsFormVisible(false)}
                  className="bg-gray-400 text-white px-6 py-2 rounded-md hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Banner / Poster Section */}
      {submittedRequest && (
        <section className="py-20 bg-muted mt-12">
          <div className="container mx-auto px-4 max-w-xl">
            <div ref={bannerRef} className="bg-gradient-to-r from-primary/20 to-secondary/20 shadow-2xl rounded-2xl p-8 text-center relative">
              <h2 className="text-3xl font-bold text-primary mb-4">🏐 Game Request 🏐</h2>
              <p className="text-lg font-semibold"><span className="font-bold">Name:</span> {submittedRequest.name}</p>
              <p className="text-lg font-semibold"><span className="font-bold">Email:</span> {submittedRequest.email}</p>
              <p className="text-lg font-semibold"><span className="font-bold">Phone:</span> {submittedRequest.phone}</p>
              <p className="text-lg font-semibold"><span className="font-bold">Date:</span> {submittedRequest.date}</p>
              <p className="text-lg font-semibold"><span className="font-bold">Time:</span> {submittedRequest.time}</p>
              <p className="text-lg font-semibold"><span className="font-bold">Venue:</span> {submittedRequest.venue}</p>
              <p className="text-lg font-semibold mt-2"><span className="font-bold">Message:</span> {submittedRequest.message}</p>

              <div className="flex justify-center gap-4 mt-6">
                <button
                  onClick={shareBanner}
                  className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors"
                >
                  Share Banner on WhatsApp
                </button>
                <button
                  onClick={() => setSubmittedRequest(null)}
                  className="bg-gray-400 text-white px-6 py-2 rounded-md hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Header;
