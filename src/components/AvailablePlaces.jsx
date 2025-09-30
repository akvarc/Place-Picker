import { useEffect, useState } from "react";
import Places from "./Places.jsx";
import Error from "./Error.jsx";
import { sortPlacesByDistance } from "../loc.js";
import { fetchAavailablePlaces } from "./http.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [availabelplaces, setAvailabeplaces] = useState([]);
  const [error, setError] = useState();
  useEffect(() => {
    async function fetchplaces() {
      setIsFetching(true);
      try {
        const places =  await  fetchAavailablePlaces();
        navigator.geolocation.getCurrentPosition((position)=>{
          const sortedPlaces= sortPlacesByDistance(places , position.coords.latitude,position.coords.altitude)
        setAvailabeplaces(sortedPlaces);
        setIsFetching(false);
        });
        
      } catch (error) {
        setError({message : error.message || "Could not fetch places,please try again later"});
      }

      
    }
    fetchplaces();
  }, []);

  if(error) {
    return ( <Error title="An error occured !" message={error.message} />   )
  }
  return (
    <Places
      title="Available Places"
      places={availabelplaces}
      isLoading={isFetching}
      loadingText="Fetching place data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
