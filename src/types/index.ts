export interface ShippingService {
  id: string;
  containerType: "20ft Standard" | "40ft Standard" | "40ft High Cube" | "20ft Reefer" | "40ft Reefer" | "Flat Rack";
  origin: string;
  destination: string;
  route: string; // "Lagos → Rotterdam"
  priceUSD: number;
  transitDays: number;
  carrier: string;
  departureFrequency: string; // "Weekly" | "Bi-weekly" etc.
  availableSlots: number;
  tags: string[];
}

export interface FilterState {
  route: string;
  minPrice: number;
  maxPrice: number;
  containerType: string;
}
