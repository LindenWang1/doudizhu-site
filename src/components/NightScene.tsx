import { DriftingCloud, NightVillage } from "./art/NightVillage";
import { WheatField } from "./WheatField";

/** The game's village at night, behind the first and last sections of the page. */
export function NightScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <NightVillage className="absolute bottom-0 left-0 h-[34rem] w-full max-sm:-left-[70vw] max-sm:h-[26rem] max-sm:w-[170vw]" />
      <DriftingCloud className="absolute top-72 left-[6%] w-40 opacity-70 max-lg:hidden" />
      <WheatField className="absolute inset-x-0 -bottom-20 h-44 w-full max-sm:-bottom-8 max-sm:h-28" />
    </div>
  );
}
