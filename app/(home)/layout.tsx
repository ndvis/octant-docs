import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      <footer className="w-full border-t py-6 text-center text-sm">
        <span className="text-fd-muted-foreground">Copyright © 2026</span>{" "}
        <a
          href="https://lazarusa.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 ease-out hover:bg-[length:100%_1px]"
        >
          Lázaro Alonso
        </a>
        .
      </footer>
    </HomeLayout>
  );
}
