import SettingSidebar from "@/components/skiller/settings/SettingSidebar";

interface SettingLayoutProps {
  children: React.ReactNode;
}

const SettingLayout = ({ children }: SettingLayoutProps) => {
  return (
    <div className="flex flex-1 h-screen  pt-16 pb-6">
      <div className="pt-10 flex w-full h-full">
        <SettingSidebar />
        <main className="flex-1 h-full overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default SettingLayout;
