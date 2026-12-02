/** Our Story page (/our-story): founders, travel, Italian cider, timeline, values and moments. */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { storySeo } from "@/data/pages/our-story";
import { StoryHero } from "@/components/sections/our-story/StoryHero";
import { StoryFounders } from "@/components/sections/our-story/StoryFounders";
import { StoryTravel } from "@/components/sections/our-story/StoryTravel";
import { StoryItalian } from "@/components/sections/our-story/StoryItalian";
import { StoryTimeline } from "@/components/sections/our-story/StoryTimeline";
import { StoryValues } from "@/components/sections/our-story/StoryValues";
import { StoryMoments } from "@/components/sections/our-story/StoryMoments";
import { StoryCollection } from "@/components/sections/our-story/StoryCollection";
import { StoryJoin } from "@/components/sections/our-story/StoryJoin";

export const Route = createFileRoute("/our-story")({
  staticData: { sitemap: true },
  head: () => pageHead({ path: "/our-story", ...storySeo }),
  component: Story,
});

function Story() {
  return (
    <div className="retro-page story-page">
      <StoryHero />
      <StoryFounders />
      <StoryTravel />
      <StoryItalian />
      <StoryTimeline />
      <StoryValues />
      <StoryMoments />
      <StoryCollection />
      <StoryJoin />
    </div>
  );
}
