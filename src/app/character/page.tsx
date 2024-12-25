import Character from "@/components/pages/characters/Character";
import CharacterBackground from "@/components/pages/characters/CharacterBackground";
import CommingSoonDialog from "@/components/pages/characters/CommingSoonDialog";

export default function CharacterPage() {
  return (
    <>
      <div className="relative">
        <CharacterBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
        <Character />
      </div>
      <CommingSoonDialog />
    </>
  );
}
