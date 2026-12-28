# Neural Nexus

A student wellbeing prototype for Smart India Hackathon. Students can complete a guided check-in, browse resources and try a conversational assistant. My contribution focused on the interface and chat experience.

**Next.js · TypeScript · Tailwind CSS · Genkit**

## Explore the prototype

| Screen | What to try |
| --- | --- |
| [Check-in](src/app/check-in/page.tsx) | Follow the questions and review how responses become a mood summary. |
| [Chat](src/app/chatbot/page.tsx) | Try a fictional study scenario and inspect how the chat handles a failed model request. |
| [Resources](src/app/resources/) | Browse articles independently of the conversation. |
| [Appointments](src/app/appointments/page.tsx) | Explore the sample schedule. Changes are held in interface state. |

Use fictional inputs. AI features can send responses to an external service. This student prototype does not provide diagnosis, emergency support or real appointment bookings.

## Local development

Use Node.js and npm from the repository root.

```bash
npm ci
npm run dev
```

Open [localhost:9002](http://localhost:9002). For AI features, configure the Google AI provider with a server-side `GEMINI_API_KEY` in `.env.local`. Check that your account supports the model selected in [the Genkit configuration](src/ai/genkit.ts). Restart the development server after changing the environment. Keep keys out of Git.

Run `npm run typecheck` to check the TypeScript source. The [Genkit flows](src/ai/flows/) can also be inspected with `npm run genkit:dev` using the provider credentials in your shell.
