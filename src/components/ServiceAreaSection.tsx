import { MapPin, Building, Home } from "lucide-react";

const ServiceAreaSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Coverage
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6">
            Service Areas
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            We provide doorstep service across your city. Whether it's your home, office, or
            commercial establishment — our technicians are just a call away.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-accent">
              <Home className="h-8 w-8 text-accent-foreground" />
              <h3 className="font-bold text-foreground">Residential</h3>
              <p className="text-muted-foreground text-sm">
                Apartments, villas, and homes
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-accent">
              <Building className="h-8 w-8 text-accent-foreground" />
              <h3 className="font-bold text-foreground">Commercial</h3>
              <p className="text-muted-foreground text-sm">
                Shops, showrooms, and malls
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-accent">
              <MapPin className="h-8 w-8 text-accent-foreground" />
              <h3 className="font-bold text-foreground">Offices</h3>
              <p className="text-muted-foreground text-sm">
                Corporate offices and co-working spaces
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaSection;
