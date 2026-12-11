import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Page({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        {title && (
          <header className="bg-linear-to-r from-blue-900 to-blue-700 px-4 py-10 text-center text-white">
            <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
            <div className="mx-auto mt-3 h-1 w-20 rounded bg-amber-400" />
          </header>
        )}
        {children}
      </main>
      <Footer />
    </>
  );
}
