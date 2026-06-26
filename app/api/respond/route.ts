import { chatJSON } from "@/lib/ai";
import { prompts, type Relationship } from "@/lib/prompts";
import { handle, readBody } from "@/lib/route";

type Body = { text?: string; relationship?: Relationship; tonePref?: string };

export async function POST(req: Request) {
  return handle(async () => {
    const { text = "", relationship, tonePref } = await readBody<Body>(req);
    return chatJSON(
      prompts.respond(relationship, tonePref),
      `Rewrite my raw thought into a socially smooth message:\n\n"""${text}"""`,
      { demoKey: "respond", demoInput: text, temperature: 0.6 },
    );
  });
}
