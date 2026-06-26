import { chatJSON } from "@/lib/ai";
import { prompts } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Body = { text?: string };

export async function POST(req: Request) {
  return handle(async () => {
    const { text = "" } = await readBody<Body>(req);
    return chatJSON(
      prompts.idioms(),
      `Find non-literal language in this text:\n\n"""${text}"""`,
      { demoKey: "idioms", demoInput: text, temperature: 0.2 },
    );
  });
}
