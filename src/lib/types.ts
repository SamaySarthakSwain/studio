export interface Incident {
  id: string;
  timestamp: string;
  location: string;
  type: 'Sudden Stop' | 'Impact' | 'Near Miss';
  speed: number; // km/h
  accelerometerData: number[];
  gyroscopeData: number[];
  description: string;
}

export interface V2VAlert {
  id: string;
  timestamp: string;
  type: 'Incident Ahead' | 'Road Hazard' | 'Heavy Traffic';
  distance: string; // e.g., "500m"
  details: string;
}

export interface Place {
    id: string;
    name: string;
    description: string;
    position: {
        lat: number;
        lng: number;
    };
}
