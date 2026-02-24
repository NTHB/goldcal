import Exchange from "./exchange";
import Calculator from "./calculator";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <div className="flex flex-col items-center justify-center gap-6 text-center sm:text-left ">
          <Calculator />

          <Exchange />

        </div>
      </main>
    </div>
  );
}
