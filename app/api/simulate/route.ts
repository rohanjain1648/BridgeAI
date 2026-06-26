import { chat, type ChatMessage, parseJSON } from "@/lib/ai";
import { prompts, type Relationship } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Turn = { role: "user" | "assistant"; content: string };
type Body = {
  scenario?: string;
  relationship?: Relationship;
  history?: Turn[];
  message?: string;
};

export async function POST(req: Request) {
  return handle(async () => {
    const { scenario = "", relationship, history = [], message = "" } = await readBody<Body>(req);

    const messages: ChatMessage[] = [
      { role: "system", content: prompts.simulate(scenario, relationship) },
      ...history.map((t) => ({ role: t.role, content: t.content }) as ChatMessage),
      { role: "user", content: message },
    ];

    // Both demo and live mode return a JSON envelope { reply, feedback }.
    const raw = await chat(messages, {
      demoKey: "simulate",
      demoInput: message,
      temperature: 0.7,
      json: true,
    });

    try {
      return parseJSON<{ reply: string; feedback: string }>(raw);
    } catch {
      return { reply: raw, feedback: "" };
    }
  });
}
