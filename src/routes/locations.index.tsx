import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowRight, Clock } from "lucide-react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { locationsQuery } from "@/lib/locations.query";
import { listFaqsPublic } from "@/lib/faqs.functions";
import { FaqSection } from "@/components/FaqSection";
import { canonicalUrl } from "@/lib/site";
import { UAEMap } from "@/components/UAEMap";
import { settingsQuery, getSetting } from "@/lib/settings.query";

const locationsFaqsQuery = () =>
  queryOptions({
    queryKey: ["faqs", "list", "locations"],
    queryFn: () => listFaqsPublic({ data: { page: "locations" } }),
  });

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "UAE Coverage | Chiller Van Transport in All 7 Emirates — IQRAR" },
      { name: "description", content: "IQRAR chiller van and freezer truck transport across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain." },
      { property: "og:title", content: "UAE Coverage — IQRAR Chiller Van Transport" },
      { property: "og:description", content: "Refrigerated transport in all seven emirates. Local response teams and same-day cross-emirate delivery." },
      { property: "og:url", content: canonicalUrl("/locations") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(locationsQuery()),
      context.queryClient.ensureQueryData(locationsFaqsQuery()),
      context.queryClient.ensureQueryData(settingsQuery()),
    ]),
  component: LocationsPage,
});

function LocationsPage() {
  const { data: CITIES } = useSuspenseQuery(locationsQuery());
  const { data: faqs = [] } = useSuspenseQuery(locationsFaqsQuery());
  const { data: settings } = useSuspenseQuery(settingsQuery());

  return (
    <>
      <section className="container-page pt-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent text-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-widest">
            {getSetting(settings, "locations_hero_eyebrow", "Coverage")}
          </div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-navy tracking-tight">
            {getSetting(settings, "locations_hero_title", "Chiller van transport in every emirate.")}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            {getSetting(
              settings,
              "locations_hero_subtitle",
              "Tap any emirate below to see local coverage, response times and popular routes.",
            )}
          </p>
        </div>
      </section>

      <section className="container-page py-12">
        <UAEMap cities={CITIES} />
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((c) => (
            <Link
              key={c.slug}
              to="/locations/$city"
              params={{ city: c.slug }}
              className="group rounded-3xl border border-border bg-card p-6 shadow-card hover-lift flex flex-col"
            >
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-xl gradient-brand text-white flex items-center justify-center">
                  <MapPin className="h-6 w-6" />
                </div>
                <span className="text-xs text-muted-foreground font-medium" dir="rtl">{c.arabic}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-navy">{c.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3 flex-1">{c.blurb}</p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-primary font-semibold">
                  <Clock className="h-3.5 w-3.5" /> {c.response_time}
                </span>
                <span className="inline-flex items-center gap-1 text-navy font-semibold group-hover:gap-2 transition-all">
                  View <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="max-w-3xl text-muted-foreground leading-relaxed">
          <h2 className="font-display text-3xl font-bold text-navy tracking-tight">
            Chiller van rental across the UAE
          </h2>
          <p className="mt-4">
            IQRAR runs chiller vans and freezer trucks in all seven emirates, 24 hours a day. Whether
            you're moving fresh produce from Deira, seafood from Fujairah Port or medicines to a
            clinic in Abu Dhabi, we plan each trip around the temperature your cargo needs. Chiller
            vans hold 0°C to +10°C, and freezer trucks handle frozen goods.
          </p>

          <h3 className="mt-8 font-display text-xl font-semibold text-navy">
            Response times by emirate
          </h3>
          <ul className="mt-3 list-disc pl-5 space-y-1">
            <li>
              <Link to="/locations/$city" params={{ city: "dubai" }} className="text-primary underline">Dubai</Link>{" "}
              and{" "}
              <Link to="/locations/$city" params={{ city: "sharjah" }} className="text-primary underline">Sharjah</Link>
              : 30–60 minutes
            </li>
            <li>
              <Link to="/locations/$city" params={{ city: "ajman" }} className="text-primary underline">Ajman</Link>
              : 45–75 minutes
            </li>
            <li>
              <Link to="/locations/$city" params={{ city: "abu-dhabi" }} className="text-primary underline">Abu Dhabi</Link>
              : 45–90 minutes
            </li>
            <li>
              <Link to="/locations/$city" params={{ city: "umm-al-quwain" }} className="text-primary underline">Umm Al Quwain</Link>
              : 60–90 minutes
            </li>
            <li>
              <Link to="/locations/$city" params={{ city: "ras-al-khaimah" }} className="text-primary underline">Ras Al Khaimah</Link>
              : 60–120 minutes
            </li>
            <li>
              <Link to="/locations/$city" params={{ city: "fujairah" }} className="text-primary underline">Fujairah</Link>
              : 90–150 minutes
            </li>
          </ul>

          <h3 className="mt-8 font-display text-xl font-semibold text-navy">
            Inter-emirate cold transport
          </h3>
          <p className="mt-3">
            Many of our runs cross emirate borders: Jebel Ali to Abu Dhabi, Sharjah's Industrial Area
            to Dubai hotels, Fujairah Port to Dubai and Sharjah, and UAQ to Ajman and Ras Al Khaimah.
            One booking covers the whole trip, with the same van and the same temperature from pickup
            to delivery.
          </p>

          <h3 className="mt-8 font-display text-xl font-semibold text-navy">Rental options</h3>
          <p className="mt-3">
            Choose daily, weekly or monthly rental, with a driver or self-drive (subject to rental
            terms). Businesses with regular routes, such as supermarkets, caterers and pharma
            distributors, usually choose monthly contracts. Short-term rental suits events, seasonal
            peaks and one-off deliveries.
          </p>

          <h3 className="mt-8 font-display text-xl font-semibold text-navy">What we carry</h3>
          <p className="mt-3">
            Fruit and vegetables, dairy, meat and poultry, seafood, frozen food, chocolate and
            confectionery, flowers and plants, and pharmaceutical and medical supplies. See{" "}
            <Link to="/services" className="text-primary underline">all services</Link>.
          </p>

          <p className="mt-8">
            Not sure which emirate covers your route? Call or WhatsApp{" "}
            <a href="tel:+971505986571" className="text-primary font-semibold underline">
              +971 50 598 6571
            </a>{" "}
            with your pickup and drop-off points and we'll confirm availability and price.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} eyebrow="FAQ" title="Coverage questions, answered." />
    </>
  );
}
