import Header from "./header/header";
import Main from "./main/main";
import Uslugi from "./uslugi/uslugi";
import Onas from "./onas/onas";
import Kontakt from "./kontakt/kontakt";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Main />
        <Uslugi />
        <Onas />
      </main>
      <Kontakt />
    </>
  );
}