/**
 * Component voor het weergeven van een individuele tour.
 * Beheert readMore state en animatie bij verwijderen.
 */
import { TOUR } from "../types";
import { useState, memo } from "react";

interface TourProps {
  tour: TOUR;
  removeTour: (id: string) => void;
}

const Tour = memo(({ tour, removeTour }: TourProps) => {
  const [readMore, setReadMore] = useState<boolean>(false);
  const [isRemoving, setIsRemoving] = useState<boolean>(false);

  const { image, info, name, price, id } = tour;

  // Start verwijder animatie en verwijder tour na timeout
  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      removeTour(id);
    }, 500); // Match animatie duur
  };

  return (
    <article className={`single-tour ${isRemoving ? "removing" : ""}`}>
      <img src={image} alt={name} />
      <footer>
        {/* Tour informatie header */}
        <div className="tour-info">
          <h4>{name}</h4>
          <h4 className="tour-price">${price}</h4>
        </div>

        {/* Beschrijving met read more functionaliteit */}
        <p>
          {readMore ? info : `${info.substring(0, 200)}...`}
          <button
            className="read-more-btn"
            onClick={() => setReadMore(!readMore)}
            aria-expanded={readMore}
            aria-label={
              readMore ? "Show less information" : "Read more information"
            }
          >
            {readMore ? "Show Less" : "Read More"}
          </button>
        </p>

        {/* Verwijder button */}
        <button
          className="delete-btn"
          onClick={handleRemove}
          aria-label={`Remove ${name} from tours`}
        >
          Not Interested
        </button>
      </footer>
    </article>
  );
});

Tour.displayName = "Tour";

export default Tour;
