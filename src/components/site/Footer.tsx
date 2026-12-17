import { Wrap } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-tinta py-6.5 text-[13px] text-cinza">
      <Wrap className="flex items-center justify-between gap-3">
        <img src="/logo-black.png" alt="" className="h-9" />
        <span>© {new Date().getFullYear()} Subúrbio Barbearia</span>
      </Wrap>
    </footer>
  );
}
