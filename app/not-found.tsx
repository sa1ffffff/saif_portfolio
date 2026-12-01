import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap plain">
        <h1>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          There’s no page here. <a href="/">Go home</a>.
        </h1>
      </main>
    </>
  );
}
