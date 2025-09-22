'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-driven anomaly detection using sensor data.
 *
 * It includes:
 * - `detectAnomaly`: Function to trigger anomaly detection.
 * - `AnomalyDetectionInput`: Input type for sensor data.
 * - `AnomalyDetectionOutput`: Output type indicating anomaly status and insights.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  accelerometerData: z.array(z.number()).describe('Accelerometer data readings.'),
  gyroscopeData: z.array(z.number()).describe('Gyroscope data readings.'),
  speed: z.number().describe('Current speed of the vehicle.'),
  location: z.string().describe('The current location of the vehicle.'),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyDetectionOutputSchema = z.object({
  isAnomalyDetected: z.boolean().describe('Indicates if an anomaly is detected.'),
  anomalyExplanation: z.string().describe('Explanation of the detected anomaly.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

export async function detectAnomaly(input: AnomalyDetectionInput): Promise<AnomalyDetectionOutput> {
  return anomalyDetectionFlow(input);
}

const anomalyDetectionPrompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyDetectionOutputSchema},
  prompt: `You are an AI assistant specialized in detecting driving anomalies.
  Analyze the provided sensor data to identify unusual patterns that may indicate potential incidents.

  Sensor Data:
  - Accelerometer Data: {{{accelerometerData}}}
  - Gyroscope Data: {{{gyroscopeData}}}
  - Speed: {{{speed}}} km/h
  - Location: {{{location}}}

  Based on this data, determine if there is an anomaly and provide a brief explanation.
  Consider sudden changes in acceleration, unusual gyroscope readings, and any correlation with the vehicle's speed and location.
  Set the isAnomalyDetected field appropriately and provide an anomalyExplanation if an anomaly is detected.
  If the driving behavior is normal, set isAnomalyDetected to false and anomalyExplanation to "No anomaly detected".`,
});

const anomalyDetectionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionPrompt(input);
    return output!;
  }
);
