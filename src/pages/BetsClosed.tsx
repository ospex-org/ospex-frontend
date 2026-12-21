import { useEffect } from "react";

const title = "ospex · bets closed";

export default function BetsClosed() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <p>Bets are closed here.</p>
    </main>
  );
}
