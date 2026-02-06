import { CheckCircle, Shield, Zap, ThermometerSun } from "lucide-react";

const benefits = [
  {
    icon: CheckCircle,
    title: "3 Annual Services",
    description: "Deep cleaning, gas check & full inspection three times a year.",
  },
  {
    icon: Shield,
    title: "PCB Repair Included",
    description: "Circuit board and electrical component repair covered under AMC.",
  },
  {
    icon: Zap,
    title: "Priority Service",
    description: "AMC customers get priority scheduling with faster response times.",
  },
  {
    icon: ThermometerSun,
    title: "Better Performance",
    description: "Regular maintenance ensures optimal cooling and lower electricity bills.",
  },
];

const AMCSection = () => {
  return (
    <section id="amc" className="py-20 lg:py-28 bg-gradient-amc relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary-foreground/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary-foreground/5 translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary-foreground/70 uppercase tracking-wider mb-3">
            Save More, Stay Cool
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-4">
            Annual Maintenance Contract
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Protect your investment with our comprehensive AMC plans. Regular maintenance means
            fewer breakdowns, better cooling, and lower energy bills.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/15 transition-all duration-300"
            >
              <benefit.icon className="h-10 w-10 text-primary-foreground mb-4" />
              <h3 className="text-lg font-bold text-primary-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all"
          >
            Get AMC Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default AMCSection;
