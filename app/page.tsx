import Banner from "@/components/Banner";
import LayoutWrapper from "@/components/LayoutWrapper";
import LiveRow from "@/components/LiveRow";
import MusicRow from "@/components/MusicRow";
import PlatformRow from "@/components/PlatformRow";
import Row from "@/components/Row";
import ShortsRow from "@/components/ShortsRow";
import VlogRow from "@/components/VlogRow";

export default function Home() {
  return (
    <div className="">
      <LayoutWrapper>
      <Banner />
      <LiveRow />
      <div className="pt-20 px-6">
        <Row title="Trending Now" />
        <ShortsRow />
        {/* <Row title="Recommended For You" /> */}
        {/* <Row title="Popular Shorts" /> */}
        <VlogRow />
        <MusicRow />
              <PlatformRow />

      </div>
      </LayoutWrapper>
    </div>
  );
}