// /types/index.ts

// -------- Traveller --------
export interface Traveller {
  name: string;
  email: string;
  phone: string;
  dob?: string;
  gender?: string;
  passport?: string;
}

// -------- Flight Fare --------
export interface Fare {
  fareId: string;
  price: number;
  currency: string;
  cabin: string;
}

// -------- Flight --------
export interface Flight {
  airline: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  flightKey: string;
  fares: Fare[];
}

// -------- Search --------
export interface Search {
  searchId: string;
  flights: Flight[];
}

// -------- Selected Flight --------
export interface SelectedFlight {
  searchId: string;
  flight: Flight;
  selectedFareId: string;
}

// -------- Booking --------
export interface Booking {
  bookingId: string;
  searchId: string;
  traveller: Traveller;
  flight: Flight;
  lockedPrice: number;
}
