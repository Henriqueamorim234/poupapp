import logo from "../../assets/logo.svg";

export const Aside = () => {
  return (
    <aside className="bg-neutral-header flex flex-col min-h-screen max-w-70.5 py-20 px-10 gap-14">
      <img src={logo} alt="" className="" />
      <footer className="text-neutral-text text-[13px] leading-[120%] text-center">
        Desenvolvido por Henrique. Projeto fictício sem fins comerciais.
      </footer>
    </aside>
  );
};
