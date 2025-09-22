"use client";

import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { useState } from 'react';
import { odishaPlaces } from '@/lib/mock-data';
import type { Place } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '0.5rem',
};

const center = {
  lat: 20.9517,
  lng: 85.0985
};

export default function MapView() {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""
  });

  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  if (loadError) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin/> Map View</CardTitle>
                <CardDescription>Error loading maps. Please check your API key.</CardDescription>
            </CardHeader>
            <CardContent>
                <div>Error loading maps</div>
            </CardContent>
        </Card>
    )
  }

  if (!isLoaded) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin/> Map View</CardTitle>
                <CardDescription>Locations of interest in Odisha, India.</CardDescription>
            </CardHeader>
            <CardContent>
                <div style={containerStyle} className="flex items-center justify-center bg-muted">
                    <p>Loading Map...</p>
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <MapPin className="h-6 w-6 text-accent" />
            Places in Odisha, India
        </CardTitle>
        <CardDescription>
            Click on a marker to see more information about a place.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={7}
        >
          {odishaPlaces.map((place) => (
            <Marker
              key={place.id}
              position={place.position}
              onClick={() => {
                setSelectedPlace(place);
              }}
            />
          ))}

          {selectedPlace && (
            <InfoWindow
              position={selectedPlace.position}
              onCloseClick={() => {
                setSelectedPlace(null);
              }}
            >
              <div>
                <h3 className="font-bold">{selectedPlace.name}</h3>
                <p>{selectedPlace.description}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </CardContent>
    </Card>
  );
}
