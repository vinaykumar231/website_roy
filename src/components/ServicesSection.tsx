import {
  Snowflake,
  Wind,
  Droplets,
  Thermometer,
  Cpu,
  Settings,
  RefrigeratorIcon,
  Microwave,
  WashingMachine,
} from "lucide-react";

const services = [
  {
    icon: Snowflake,
    title: "AC Installation & Uninstallation",
    description: "Professional split & window AC setup and safe removal with proper handling.",
  },
  {
    icon: Droplets,
    title: "Gas Refilling & Leak Detection",
    description: "Expert refrigerant gas top-up and precise leak detection services.",
  },
  {
    icon: Wind,
    title: "AC Deep Cleaning",
    description: "Thorough cleaning of filters, coils, and drains for optimal performance.",
  },
  {
    icon: Thermometer,
    title: "Cooling Problem Fix",
    description: "Diagnose and resolve all cooling issues — weak airflow, warm air, etc.",
  },
  {
    icon: Cpu,
    title: "PCB & Electrical Repair",
    description: "Circuit board and electrical component repair by trained technicians.",
  },
  {
    icon: Settings,
    title: "Compressor Replacement",
    description: "Quality compressor replacement with warranty for all AC brands.",
  },
  {
    icon: RefrigeratorIcon,
    title: "Fridge Repair",
    description: "Complete refrigerator repair — cooling issues, thermostat, compressor & more.",
  },
  {
    icon: Microwave,
    title: "Microwave Repair",
    description: "Fix turntable, heating, display and door issues in all microwave brands.",
  },
  {
    icon: WashingMachine,
    title: "Washing Machine Repair",
    description: "Front-load & top-load washing machine repair — drum, motor, drainage.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From installation to repairs, we handle all your AC and home appliance needs with expertise.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-6 lg:p-8 border border-border shadow-service-card hover:shadow-service-card-hover hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5 group-hover:bg-gradient-primary transition-all duration-300">
                <service.icon className="h-7 w-7 text-accent-foreground group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
