import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";

const Home: React.FC<any> = ({ params: { locale } }) => {
  unstable_setRequestLocale(locale);
  const t = useTranslations("Home");

  return (
    <main>
      <div className="bg-background text-textprimary h-[100vh]">
        <h1 className="font-nohemiSemiBold text-black text-heading leading-heading">
          One Texh
        </h1>
        <h1 className="text-heading leading-heading">This is Next14 Boilerplate</h1>
        1. RTL - Done
        <br />
        2. Dark Mode
        <br />
        3. Local Fonts
      </div>

    </main>
  );
};
export default Home;
