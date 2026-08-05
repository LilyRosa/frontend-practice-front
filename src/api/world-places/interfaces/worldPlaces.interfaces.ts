export interface WorldPlaceInput {
  place: string;
  description: string;
  country: string;
  visited: boolean;
}

export interface WorldPlaceOutput {
  id: number;
  place: string;
  description: string;
  country: string;
  visited: boolean;
}

export interface WorldPlaceCreateInput {
  place: string;
  description: string;
  country: string;
}
