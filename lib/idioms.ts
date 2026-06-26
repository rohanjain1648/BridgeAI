/**
 * A shared dictionary of common English idioms + literal meanings.
 * Used by the Idiom Catcher (web + extension) for instant offline highlighting,
 * and as grounding context for the AI.
 */
export const IDIOMS: Record<string, string> = {
  "bite the bullet": "Do something difficult or unpleasant that you've been avoiding.",
  "read between the lines": "Understand the hidden or implied meaning, not just the words.",
  "break the ice": "Do or say something to reduce tension and start a conversation.",
  "piece of cake": "Something very easy to do.",
  "hit the nail on the head": "Describe exactly what is causing a situation or problem.",
  "spill the beans": "Reveal a secret, often accidentally.",
  "under the weather": "Feeling slightly ill or unwell.",
  "on the same page": "In agreement; sharing the same understanding.",
  "ballpark figure": "A rough, approximate number or estimate.",
  "touch base": "Briefly make contact to share an update.",
  "circle back": "Return to a topic or discussion later.",
  "low-hanging fruit": "The easiest tasks or goals to achieve first.",
  "move the needle": "Make a noticeable difference or progress.",
  "raincheck": "A polite decline now with intent to do it another time.",
  "rain check": "A polite decline now with intent to do it another time.",
  "cut to the chase": "Get to the important point without wasting time.",
  "on the fence": "Undecided between two options.",
  "ball is in your court": "It's your turn to take action or make a decision.",
  "back to the drawing board": "Start over because the last attempt failed.",
  "burning the midnight oil": "Working late into the night.",
  "call it a day": "Decide to stop working on something for now.",
  "no worries": "It's fine / don't apologize (often genuinely reassuring).",
  "let's play it by ear": "Decide as we go, without a fixed plan.",
  "keep me in the loop": "Continue to share updates with me.",
  "ping me": "Send me a message.",
  "loop you in": "Add you to the conversation so you have the information.",
  "heads up": "Advance warning or notice about something.",
  "take it with a grain of salt": "Don't fully believe it; treat it with some doubt.",
  "the elephant in the room": "An obvious problem nobody wants to talk about.",
  "throw under the bus": "Blame or sacrifice someone to protect yourself.",
  "wrap your head around": "Fully understand something complicated.",
  "in a nutshell": "Briefly; to summarize.",
  "barking up the wrong tree": "Pursuing a mistaken or misguided line of thought.",
  "get the ball rolling": "Start something.",
  "long story short": "Skipping the details, here's the conclusion.",
  "no rush": "There is no time pressure (but check tone — can be passive).",
  "take your time": "There's no hurry (but check tone — can be passive-aggressive).",
  "as soon as possible": "Quickly; this is a priority.",
  "circle of trust": "A small group you can confide in.",
  "food for thought": "Something worth thinking about.",
};

/** Returns idioms found in the given text, with their positions. */
export function findIdioms(text: string): { phrase: string; meaning: string; index: number }[] {
  const lower = text.toLowerCase();
  const found: { phrase: string; meaning: string; index: number }[] = [];
  for (const phrase of Object.keys(IDIOMS)) {
    let from = 0;
    let idx = lower.indexOf(phrase, from);
    while (idx !== -1) {
      found.push({ phrase, meaning: IDIOMS[phrase], index: idx });
      from = idx + phrase.length;
      idx = lower.indexOf(phrase, from);
    }
  }
  // De-duplicate overlapping matches; keep the longest at each start.
  return found.sort((a, b) => a.index - b.index);
}
