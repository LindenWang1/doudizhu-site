/**
 * The common scoring: the winning bid (1, 2 or 3) is the stake, and every bomb, every rocket and a spring
 * each double it. The landlord settles with both peasants, so the landlord's swing is twice a peasant's.
 */
export type HandResult = {
  bid: 1 | 2 | 3;
  bombs: number;
  rockets: number;
  spring: boolean;
  landlordWins: boolean;
};

export type Settlement = {
  doublings: number;
  multiplier: number;
  /** What each peasant wins or loses. */
  perPeasant: number;
  landlord: number;
  peasants: [number, number];
};

export function settle({ bid, bombs, rockets, spring, landlordWins }: HandResult): Settlement {
  const doublings = bombs + rockets + (spring ? 1 : 0);
  const multiplier = 2 ** doublings;
  const perPeasant = bid * multiplier;
  const sign = landlordWins ? 1 : -1;
  return {
    doublings,
    multiplier,
    perPeasant,
    landlord: sign * perPeasant * 2,
    peasants: [-sign * perPeasant, -sign * perPeasant],
  };
}
