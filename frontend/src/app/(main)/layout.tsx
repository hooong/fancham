import { Gnb } from "@/components/ui/Gnb";
import { BottomTabBar } from "@/components/ui/BottomTabBar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Gnb isLoggedIn={true} />
      <main className="max-w-5xl mx-auto px-4 py-6 pb-20 md:pb-6 min-h-screen">{children}</main>
      <BottomTabBar />
    </>
  );
}
