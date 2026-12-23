/**
 * The game's scoring: the stake starts at 1, and every grab, every bomb, every rocket and a spring each
 * double it. The landlord settles with both farmers, so the landlord's swing is twice a farmer's.
 */
export type HandResult = {
  grabs: number;
  bombs: number;
  rockets: number;
  spring: boolean;
  landlordWins: boolean;
};

export type Settlement = {
  /** What each farmer wins or loses. */
  perFarmer: number;
  landlord: number;
  farmers: [number, number];
};

/** The caller, then each of the others, then the caller once more. */
export const MAX_GRABS = 3;

export function settle({ grabs, bombs, rockets, spring, landlordWins }: HandResult): Settlement {
  const perFarmer = 2 ** (grabs + bombs + rockets + (spring ? 1 : 0));
  const sign = landlordWins ? 1 : -1;
  return {
    perFarmer,
    landlord: sign * perFarmer * 2,
    farmers: [-sign * perFarmer, -sign * perFarmer],
  };
}
