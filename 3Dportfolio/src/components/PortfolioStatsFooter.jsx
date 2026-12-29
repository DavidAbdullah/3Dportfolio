import { useEffect, useState } from "react";

const STATS_URL = "https://portfolio-chat-api-omega.vercel.app/api/stats";

export function PortfolioStatsFooter() {
  const [stats, setStats] = useState({ views: null, aiChats: null });

  useEffect(() => {
    const key = "portfolio_view_counted_v1";
    const alreadyCounted = sessionStorage.getItem(key);

    (async () => {
      if (!alreadyCounted) {
        sessionStorage.setItem(key, "1");
        await fetch(STATS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ metric: "views" }),
        }).catch(() => {});
      }
      const res = await fetch(STATS_URL).catch(() => null);
      if (res?.ok) setStats(await res.json());
    })();
  }, []);

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 pr-16 text-xs text-slate-400 sm:pr-20">
      <span>© David Abdullah</span>
      <div className="flex gap-4">
        <span>Views: {stats.views ?? "—"}</span>
        <span>AI Chats: {stats.aiChats ?? "—"}</span>
      </div>
    </div>
  );
}
