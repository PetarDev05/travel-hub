import { createContext, useState, useContext } from 'react';
import { Outlet } from 'react-router-dom';

export interface Arrangement {
  id: number;
  name: string;
  destination: string;
  country: string;
  price: number;
  discount: number;
  image: string;
  description: string;
  type: string;
  date: string;
  isLastMinute: boolean;
}

export interface User {
  name: string;
  surname: string;
  email: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  reservations: number[];
  addReservation: (id: number) => void;
  arrangements: Arrangement[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

const mockArrangements: Arrangement[] = [
  {
    id: 1,
    name: "Tropical Paradise Escape",
    destination: "Bali",
    country: "Indonesia",
    price: 1299,
    discount: 20,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    description: "Experience the ultimate tropical getaway in Bali with stunning beaches, ancient temples, and vibrant culture.",
    type: "Beach Resort",
    date: "2026-06-15",
    isLastMinute: false
  },
  {
    id: 2,
    name: "Alpine Adventure",
    destination: "Chamonix",
    country: "France",
    price: 899,
    discount: 15,
    image: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800",
    description: "Discover the breathtaking beauty of the French Alps with skiing, hiking, and mountain adventures.",
    type: "Mountain Resort",
    date: "2026-07-01",
    isLastMinute: true
  },
  {
    id: 3,
    name: "Mediterranean Dream",
    destination: "Santorini",
    country: "Greece",
    price: 1599,
    discount: 25,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    description: "Explore the iconic white-washed buildings and stunning sunsets of Santorini.",
    type: "Island Getaway",
    date: "2026-08-10",
    isLastMinute: false
  },
  {
    id: 4,
    name: "Desert Oasis",
    destination: "Dubai",
    country: "UAE",
    price: 1799,
    discount: 10,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    description: "Experience luxury in the desert with world-class shopping, dining, and entertainment.",
    type: "City Break",
    date: "2026-05-20",
    isLastMinute: true
  },
  {
    id: 5,
    name: "Caribbean Bliss",
    destination: "Cancun",
    country: "Mexico",
    price: 1099,
    discount: 30,
    image: "https://images.unsplash.com/photo-1568402102990-bc541580b59f?w=800",
    description: "Relax on pristine beaches with crystal-clear waters and vibrant nightlife.",
    type: "Beach Resort",
    date: "2026-09-05",
    isLastMinute: false
  },
  {
    id: 6,
    name: "Historic Rome",
    destination: "Rome",
    country: "Italy",
    price: 799,
    discount: 5,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
    description: "Walk through history in the Eternal City with ancient ruins and world-famous cuisine.",
    type: "Cultural Tour",
    date: "2026-10-15",
    isLastMinute: false
  },
  {
    id: 7,
    name: "Safari Adventure",
    destination: "Serengeti",
    country: "Tanzania",
    price: 2299,
    discount: 15,
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800",
    description: "Witness the great migration and experience Africa's incredible wildlife up close.",
    type: "Safari",
    date: "2026-11-01",
    isLastMinute: true
  },
  {
    id: 8,
    name: "Asian Metropolis",
    destination: "Tokyo",
    country: "Japan",
    price: 1499,
    discount: 20,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    description: "Immerse yourself in the perfect blend of ancient traditions and modern technology.",
    type: "City Break",
    date: "2026-12-10",
    isLastMinute: false
  }
];

export function RootLayout() {
  const [user, setUser] = useState<User | null>({
      name: "Petar",
      surname: "Petrović",
      email: "petar.petrovic@gmail.com"
    });
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [reservations, setReservations] = useState<number[]>([]);

  const toggleWishlist = (id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const addReservation = (id: number) => {
    setReservations(prev => [...prev, id]);
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      wishlist,
      toggleWishlist,
      reservations,
      addReservation,
      arrangements: mockArrangements
    }}>
      <div className="size-full">
        <Outlet />
      </div>
    </AppContext.Provider>
  );
}
