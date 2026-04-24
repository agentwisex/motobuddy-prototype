import StatusBar from "./StatusBar";
import BottomNav from "./BottomNav";

type ScreenProps = {
  children: React.ReactNode;
  bg?: "page" | "cream" | "mint" | "blush" | "white" | "ink";
  statusBarTint?: "dark" | "light";
  showBottomNav?: boolean;
  activeNav?: "home" | "profile" | "sos";
};

const bgClass = {
  page: "bg-page",
  cream: "bg-cream",
  mint: "bg-mint",
  blush: "bg-blush",
  white: "bg-white",
  ink: "bg-ink",
};

export default function Screen({
  children,
  bg = "page",
  statusBarTint = "dark",
  showBottomNav = false,
  activeNav,
}: ScreenProps) {
  return (
    <div
      className={`relative mx-auto flex min-h-screen w-full flex-col sm:my-4 sm:min-h-[844px] sm:max-w-[390px] sm:overflow-hidden sm:rounded-[32px] sm:shadow-[0_20px_60px_rgba(0,0,0,0.3)] ${bgClass[bg]}`}
    >
      <StatusBar tint={statusBarTint} />
      <div className={`flex flex-1 flex-col ${showBottomNav ? "pb-24" : ""}`}>
        {children}
      </div>
      {showBottomNav && <BottomNav active={activeNav} />}
    </div>
  );
}
