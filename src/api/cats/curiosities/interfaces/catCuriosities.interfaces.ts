interface CuriosityInput {
  description: string;
  catId: number;
}

interface CuriosityOutput {
  id: number;
  description: string;
}

interface CatCuriosities {
  id: number;
  description: string;
  cat: CatOutput;
}
