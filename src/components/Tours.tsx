/**
 * Component voor het weergeven van de lijst met tours.
 * Toont de titel en mapped over de tours array om individuele Tour componenten te renderen.
 */
import { TOUR } from "../types";
import { memo } from "react";
import Tour from "./Tour";

interface ToursProps {
  tours: TOUR[];
  removeTour: (id: string) => void;
}

const Tours = memo(({ tours, removeTour }: ToursProps) => {
  return (
    <section>
      {/* Titel sectie met underline */}
      <div className="title">
        <h2>Our Tours</h2>
        <div className="underline"></div>
      </div>

      {/* Lijst van tour componenten */}
      <div>
        {tours.map((tour) => {
          return <Tour key={tour.id} tour={tour} removeTour={removeTour} />;
        })}
      </div>
    </section>
  );
});

Tours.displayName = "Tours";

export default Tours;
