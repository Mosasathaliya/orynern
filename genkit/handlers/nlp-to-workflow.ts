import { defineFlow } from 'genkit/flow';
import { gemini } from '@genkit-ai/googleai';
import { z } from 'zod';
import { createWorkflowJson } from '../utils/workflowBuilder';

export const nlpToWorkflow = defineFlow(
  {
    name: 'nlpToWorkflow',
    inputSchema: z.string(),
    outputSchema: z.any(), // Adjust as needed
  },
  async (command) => {
    const prompt = `
      You are an expert in creating ORYNX AI LABS (formerly n8n) workflows.
      Based on the following user command, generate the appropriate workflow JSON.

      Command: "${command}"

      Extract the required nodes, their connections, and parameters.
      Provide the output in the format expected by the workflowBuilder utility.
    `;

    const result = await gemini.generateText({
      prompt,
    });

    const workflowInstructions = result.text();

    return createWorkflowJson(workflowInstructions);
  }
);
