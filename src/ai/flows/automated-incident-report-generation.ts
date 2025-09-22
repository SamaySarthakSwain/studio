'use server';
/**
 * @fileOverview AI-powered flow for generating automated incident reports.
 *
 * - generateIncidentReport - A function to generate an incident report.
 * - IncidentReportInput - Input type for the incident report.
 * - IncidentReportOutput - Output type for the incident report.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncidentReportInputSchema = z.object({
  time: z.string().describe('Time of the incident.'),
  location: z.string().describe('Location of the incident.'),
  sensorData: z.string().describe('Sensor data recorded during the incident.'),
  description: z.string().describe('A user provided description of the incident.'),
});

export type IncidentReportInput = z.infer<typeof IncidentReportInputSchema>;

const IncidentReportOutputSchema = z.object({
  summary: z.string().describe('Summary of the incident.'),
  potentialCause: z.string().describe('Potential cause of the incident.'),
});

export type IncidentReportOutput = z.infer<typeof IncidentReportOutputSchema>;

export async function generateIncidentReport(input: IncidentReportInput): Promise<IncidentReportOutput> {
  return generateIncidentReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incidentReportPrompt',
  input: {schema: IncidentReportInputSchema},
  output: {schema: IncidentReportOutputSchema},
  prompt: `You are an AI assistant specializing in generating incident reports for vehicle accidents.
  Based on the provided information, create a concise summary of the incident and determine the potential cause.

  Time: {{{time}}}
  Location: {{{location}}}
  Sensor Data: {{{sensorData}}}
  Description: {{{description}}}

  Summary:
  Potential Cause: `,
});

const generateIncidentReportFlow = ai.defineFlow(
  {
    name: 'generateIncidentReportFlow',
    inputSchema: IncidentReportInputSchema,
    outputSchema: IncidentReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
