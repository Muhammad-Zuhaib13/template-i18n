import { useTranslations } from "next-intl";
import { unstable_setRequestLocale } from "next-intl/server";
import { Loader } from "@/app/components/ui";
const Home: React.FC<any> = ({ params: { locale } }) => {
  unstable_setRequestLocale(locale);
  const t = useTranslations("Home");

  return (
    <main>
      <Loader />
    </main>
  );
};
export default Home;
