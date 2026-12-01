import { Header } from "@/components/Chrome";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="intro">
        <h1>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          There’s no page here. <a href="/">Go home</a>.
        </h1>
      </main>
    </>
  );
}
