import SignatureHero from "@/components/Portfolio/SignatureHero";
import SelectedWork from "@/components/Portfolio/SelectedWork";
import Profile from "@/components/Portfolio/Profile";
import Journal from "@/components/Portfolio/Journal";
import Contact from "@/components/Portfolio/Contact";

export default function Home() {
  return (
    <>
      <SignatureHero>
        <Profile />
        <SelectedWork />
      </SignatureHero>
      <Journal />
      <Contact />
    </>
  );
}
