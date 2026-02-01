/**
 * Custom hook voor het beheren van tours state en logica.
 * Beheert loading, tours lijst, verwijderen en refreshen van tours.
 */
import { useState, useEffect } from "react";
import { TOUR } from "../types";
import toursData from "../data/tours.json";

export const useTours = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [tours, setTours] = useState<TOUR[]>([]);

  // Verwijder een tour op basis van ID
  const removeTour = (id: string) => {
    setTours(tours.filter((tour) => tour.id !== id));
  };

  // Reset tours naar originele data
  const refreshTours = () => {
    setTours(toursData);
  };

  // Simuleer loading en laad initiële data
  useEffect(() => {
    const timer = setTimeout(() => {
      setTours(toursData);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return { loading, tours, removeTour, refreshTours };
};
