import {
  Waves, Tv, Wine, Dumbbell, Home, Snowflake, Car, Shield,
  Mountain, ChefHat, Sparkles, Building2, TreePine, Wifi,
} from "lucide-react";

const iconMap: Record<string, typeof Waves> = {
  "Infinity Pool": Waves,
  "Pool Access": Waves,
  "Pool Pavilion": Waves,
  "Home Theater": Tv,
  "Screening Room": Tv,
  "Wine Cellar": Wine,
  "Wine Room": Wine,
  "Wine Fridge": Wine,
  "Private Gym": Dumbbell,
  "Gym Access": Dumbbell,
  "Smart Home": Home,
  Sauna: Snowflake,
  "Ski Room": Snowflake,
  "3-Car Garage": Car,
  "4-Car Garage": Car,
  "6-Car Garage": Car,
  "Garage Parking": Car,
  "Valet Parking": Car,
  "Heated Driveway": Car,
  Concierge: Shield,
  Elevator: Building2,
  "Private Elevator": Building2,
  "Ocean View": Mountain,
  "Mountain View": Mountain,
  "City View": Mountain,
  "Bay View": Mountain,
  "Harbor View": Mountain,
  "Vineyard View": Mountain,
  "Outdoor Kitchen": ChefHat,
  Spa: Sparkles,
  "Guest House": Building2,
  "Guest Suite": Building2,
  "Private Garden": TreePine,
  "Rooftop Deck": TreePine,
  Fireplace: Sparkles,
  Balcony: Wifi,
  "Wraparound Terrace": Wifi,
};

export function Amenities({ amenities }: { amenities: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {amenities.map((a) => {
        const Icon = iconMap[a] ?? Sparkles;
        return (
          <div key={a} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-5" />
            </div>
            <span className="text-sm font-medium">{a}</span>
          </div>
        );
      })}
    </div>
  );
}
