import { IkeaProduct } from "@/data/products";

export interface Question {
  product: IkeaProduct;
  choices: string[];
  correctIndex: number;
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRound(products: IkeaProduct[], count = 10): Question[] {
  const shuffled = shuffle(products);
  const selected = shuffled.slice(0, count);

  return selected.map((product) => {
    // Pick 3 random wrong answers from the remaining products
    const wrongPool = products.filter((p) => p.name !== product.name);
    const wrongAnswers = shuffle(wrongPool)
      .slice(0, 3)
      .map((p) => p.name);

    // Combine correct + wrong, then shuffle
    const allChoices = shuffle([product.name, ...wrongAnswers]);
    const correctIndex = allChoices.indexOf(product.name);

    return {
      product,
      choices: allChoices,
      correctIndex,
    };
  });
}

export function verdict(score: number, total: number): string {
  const ratio = score / total;
  if (ratio === 1) return "Perfect. Are you an IKEA employee? 🏆";
  if (ratio >= 0.8) return "Nearly flawless — impressive!";
  if (ratio >= 0.6) return "Solid IKEA knowledge.";
  if (ratio >= 0.4) return "You've definitely browsed the catalogue.";
  if (ratio >= 0.2) return "You've been to IKEA at least once.";
  return "Have you ever been to IKEA? 😅";
}
