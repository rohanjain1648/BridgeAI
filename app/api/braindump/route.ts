import { chatJSON } from "@/lib/ai";
import { prompts, type Relationship } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Body = { text?: string; relationship?: Relationship };

export async function POST(req: Request) {
  return handle(async () => {
    const { text = "", relationship } = await readBody<Body>(req);
    return chatJSON(
      prompts.braindump(relationship),
      `Organize this brain dump into a clear message:\n\n"""${text}"""`,
      { demoKey: "braindump", demoInput: text, temperature: 0.5 },
    );
  });
}
