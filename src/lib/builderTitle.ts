const PREFIXES = [
  "The", "Captain", "Chief", "Legendary", "Midnight",
  "Caffeinated", "Async", "Quantum", "Hyper", "Vibe"
];

const DEFAULT_STACKS = [
  "Full-Stack", "Frontend", "Solidity", "Rust",
  "AI/ML", "Backend", "Web3", "Design", "DevOps"
];

const GOA_NOUNS = [
  "Feni", "Shack", "Tide", "Palm", "Sunset",
  "Vibe", "Wave", "Beach", "Anjuna", "Baga", "Cashew"
];

const SUFFIXES = [
  "Architect", "Master", "Wizard", "Surfer", "Nomad",
  "Pirate", "Ninja", "Alchemist", "Warlock", "Hacker"
];

/**
 * Generates a randomized, funny Goa-themed builder title based on user input stack.
 */
export function generateBuilderTitle(inputStack?: string): string {
  const stack = inputStack?.trim()
    ? inputStack.trim().split(/[\s,/]+/)[0] // Take first main keyword
    : DEFAULT_STACKS[Math.floor(Math.random() * DEFAULT_STACKS.length)];

  const prefix = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
  const goaNoun = GOA_NOUNS[Math.floor(Math.random() * GOA_NOUNS.length)];
  const suffix = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];

  const templateChoice = Math.floor(Math.random() * 3);

  switch (templateChoice) {
    case 0:
      return `${prefix} ${stack} ${goaNoun} ${suffix}`;
    case 1:
      return `${stack} ${goaNoun} ${suffix}`;
    case 2:
      return `${prefix} ${goaNoun} ${stack} ${suffix}`;
    default:
      return `${prefix} ${stack} ${goaNoun} ${suffix}`;
  }
}
