export const ScrollExplore = () => {
  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <span className="text-xs tracking-[0.2em] text-white/60 uppercase">Scroll</span>
      <span className="text-xs tracking-[0.2em] text-white/60 uppercase -mt-2">To Explore</span>
      <div className="mt-2 h-10 w-px bg-white/30 scroll-line" />
    </div>
  );
}

export default ScrollExplore;

