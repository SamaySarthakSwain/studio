import type { Incident, V2VAlert, Place } from './types';

function generateRandomArray(length: number, min: number, max: number): number[] {
  return Array.from({ length }, () => parseFloat((Math.random() * (max - min) + min).toFixed(2)));
}

export const mockIncidents: Incident[] = [
  {
    id: 'inc-001',
    timestamp: '2024-07-29T14:30:15Z',
    location: 'Bhubaneswar',
    type: 'Sudden Stop',
    speed: 45,
    accelerometerData: generateRandomArray(3, -2, 2),
    gyroscopeData: generateRandomArray(3, -15, 15),
    description: 'Vehicle performed a sudden stop to avoid a pedestrian.',
  },
  {
    id: 'inc-002',
    timestamp: '2024-07-28T09:15:00Z',
    location: 'Puri',
    type: 'Impact',
    speed: 90,
    accelerometerData: generateRandomArray(3, -5, 5),
    gyroscopeData: generateRandomArray(3, -30, 30),
    description: 'Minor rear-end collision with another vehicle.',
  },
  {
    id: 'inc-003',
    timestamp: '2024-07-27T18:45:22Z',
    location: 'Konark',
    type: 'Near Miss',
    speed: 30,
    accelerometerData: generateRandomArray(3, -1.5, 1.5),
    gyroscopeData: generateRandomArray(3, -20, 20),
    description: 'Swerved to avoid a bicycle that entered the lane unexpectedly.',
  },
    {
    id: 'inc-004',
    timestamp: '2024-07-26T11:05:40Z',
    location: 'Berhampur',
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

export const odishaPlaces: Place[] = [
  {
    id: 'place-1',
    name: 'Konark Sun Temple',
    description: 'A 13th-century CE Sun temple at Konark about 35 kilometres northeast from Puri on the coastline of Odisha, India.',
    position: { lat: 19.8876, lng: 86.0945 },
  },
  {
    id: 'place-2',
    name: 'Puri Jagannath Temple',
    description: 'An important Hindu temple dedicated to Jagannath, a form of Vishnu, in Puri in the state of Odisha.',
    position: { lat: 19.8049, lng: 85.8182 },
  },
  {
    id: 'place-3',
    name: 'Chilika Lake',
    description: 'A brackish water lagoon, spread over the Puri, Khurda and Ganjam districts of Odisha state on the east coast of India.',
    position: { lat: 19.7212, lng: 85.3497 },
  },
  {
    id: 'place-4',
    name: 'Bhubaneswar',
    description: 'The capital and largest city of the Indian state of Odisha.',
    position: { lat: 20.2961, lng: 85.8245 },
  },
    {
    id: 'place-5',
    name: 'Simlipal National Park',
    description: 'A national park and a tiger reserve in the Mayurbhanj district in the Indian state of Odisha.',
    position: { lat: 21.9333, lng: 86.4167 },
  },
  {
    id: 'place-6',
    name: 'Berhampur',
    description: 'Berhampur is a major city on the eastern coastline of Odisha, also known as the Silk City for its silk sarees.',
    position: { lat: 19.3159, lng: 84.7941 },
  },
];
