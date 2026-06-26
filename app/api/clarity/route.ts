import { chatJSON } from "@/lib/ai";
import { prompts, type Relationship } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Body = { text?: string; relationship?: Relationship };

export async function POST(req: Request) {
  return handle(async () => {
    const { text = "", relationship } = await readBody<Body>(req);
    return chatJSON(
      prompts.clarity(relationship),
      `Check this message I'm about to send for clarity and tone risk:\n\n"""${text}"""`,
      { demoKey: "clarity", demoInput: text, temperature: 0.3 },
    );
  });
}
