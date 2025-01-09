const HomeCharacterLevel = ({ level }: { level: number }) => {
  return (
    <div className="flex items-center gap-[3px]">
      {new Array(level).fill(null).map((_, index) => (
        <i
          key={index}
          className="icon-star text-2xl text-[#E5BA54] md:text-4xl"
        ></i>
      ))}
    </div>
  );
};

export default HomeCharacterLevel;
