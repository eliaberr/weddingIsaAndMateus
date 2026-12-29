import IntroSplash from "@/components/home/IntroSplash";
import WelcomeHero from "@/components/home/WelcomeHero";
import CountdownSection from "@/components/home/CountdownSection";
import GreetingSection from "@/components/home/GreetingSection";
import InformationWeddingSection from "@/components/home/InformationWeddingSection";
import ConfirmAttendanceSection from "@/components/home/ConfirmAttendanceSection";

export default function HomePage() {
  return (
    <IntroSplash>
      <main>
        <WelcomeHero />
        <CountdownSection />
        <GreetingSection />
        <InformationWeddingSection />
        <ConfirmAttendanceSection />
      </main>
    </IntroSplash>
  );
}
