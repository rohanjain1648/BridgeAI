import { chatJSON } from "@/lib/ai";
import { prompts } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Body = { text?: string };

export async function POST(req: Request) {
  return handle(async () => {
    const { text = "" } = await readBody<Body>(req);
    return chatJSON(
      prompts.summarize(),
      `Summarize and extract action items from this:\n\n"""${text}"""`,
      { demoKey: "summarize", demoInput: text, temperature: 0.3 },
    );
  });
}
