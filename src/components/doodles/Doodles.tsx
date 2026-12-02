import { cn } from "@/lib/utils";
import { FlowerEye } from "./FlowerEye";
import { CanEye } from "./CanEye";
import { CloudSmile } from "./CloudSmile";
import { Starburst } from "./Starburst";
import { Sparkles } from "./Sparkles";
import { Squiggles } from "./Squiggles";
import { Smiley } from "./Smiley";
import { Camera } from "./Camera";
import { Heart } from "./Heart";
import { SunWaves } from "./SunWaves";
import { Peace } from "./Peace";
import { Apple } from "./Apple";
import { Arrow } from "./Arrow";
import { Cassette } from "./Cassette";
import { CanSmile } from "./CanSmile";
import { Flower } from "./Flower";
import { CanWings } from "./CanWings";
import { Mountain } from "./Mountain";
import { Rainbow } from "./Rainbow";
import { CanFlower } from "./CanFlower";

export { FlowerEye, CanEye, CloudSmile, Starburst, Sparkles, Squiggles, Smiley, Camera, Heart, SunWaves, Peace, Apple, Arrow, Cassette, CanSmile, Flower, CanWings, Mountain, Rainbow, CanFlower };

const shapes = { FlowerEye, CanEye, CloudSmile, Starburst, Sparkles, Squiggles, Smiley, Camera, Heart, SunWaves, Peace, Apple, Arrow, Cassette, CanSmile, Flower, CanWings, Mountain, Rainbow, CanFlower };
export type DoodlePlacement = { shape: keyof typeof shapes; className: string; mobile?: boolean };

export function Doodles({ items }: { items: readonly DoodlePlacement[] }) {
  return (
    <div className="doodle-layer pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true" data-m-skip>
      {items.map((item, i) => {
        const Shape = shapes[item.shape];
        return <Shape key={i} className={cn("doodle absolute text-navy", !item.mobile && "hidden md:block", item.className)} />;
      })}
    </div>
  );
}
