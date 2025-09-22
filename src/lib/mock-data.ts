import type { Incident, V2VAlert } from './types';

function generateRandomArray(length: number, min: number, max: number): number[] {
  return Array.from({ length }, () => parseFloat((Math.random() * (max - min) + min).toFixed(2)));
}

export const mockIncidents: Incident[] = [
  {
    id: 'inc-001',
    timestamp: '2024-07-29T14:30:15Z',
    location: 'Oak St & Maple Ave',
    type: 'Sudden Stop',
    speed: 45,
    accelerometerData: generateRandomArray(3, -2, 2),
    gyroscopeData: generateRandomArray(3, -15, 15),
    description: 'Vehicle performed a sudden stop to avoid a pedestrian.',
  },
  {
    id: 'inc-002',
    timestamp: '2024-07-28T09:15:00Z',
    location: 'Highway 101, Exit 4B',
    type: 'Impact',
    speed: 90,
    accelerometerData: generateRandomArray(3, -5, 5),
    gyroscopeData: generateRandomArray(3, -30, 30),
    description: 'Minor rear-end collision with another vehicle.',
  },
  {
    id: 'inc-003',
    timestamp: '2024-07-27T18:45:22Z',
    location: 'Pine St',
    type: 'Near Miss',
    speed: 30,
    accelerometerData: generateRandomArray(3, -1.5, 1.5),
    gyroscopeData: generateRandomArray(3, -20, 20),
    description: 'Swerved to avoid a bicycle that entered the lane unexpectedly.',
  },
    {
    id: 'inc-004',
    timestamp: '2024-07-26T11:05:40Z',
    location: 'Elm St & 4th Ave',
    type: 'Sudden Stop',
    speed: 50,
    accelerometerData: generateRandomArray(3, -2.5, 2.5),
    gyroscopeData: generateRandomArray(3, -18, 18),
    description: 'Emergency braking as the traffic light turned red abruptly.',
  },
];

export const mockV2VAlerts: V2VAlert[] = [
  {
    id: 'alert-001',
    timestamp: new Date().toISOString(),
    type: 'Incident Ahead',
    distance: '500m',
    details: 'Collision reported at the next intersection. Expect delays.',
  },
  {
    id: 'alert-002',
    timestamp: new Date().toISOString(),
    type: 'Road Hazard',
    distance: '1km',
    details: 'Debris on the right lane. Proceed with caution.',
  },
  {
    id: 'alert-003',
    timestamp: new Date().toISOString(),
    type: 'Heavy Traffic',
    distance: '2km',
    details: 'Congestion due to rush hour. Average speed 15 km/h.',
  },
   {
    id: 'alert-004',
    timestamp: new Date().toISOString(),
    type: 'Incident Ahead',
    distance: '800m',
    details: 'Vehicle stopped on shoulder. Emergency services on scene.',
  },
];
