import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "../components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jeevitha B. — B.Tech IT Student | Portfolio" },
      { name: "description", content: "Portfolio of Jeevitha B., B.Tech IT student at KPRIET Coimbatore — software development, cybersecurity and cloud." },
      { property: "og:title", content: "Jeevitha B. — Portfolio" },
      { property: "og:description", content: "B.Tech IT student at KPRIET exploring software development, cybersecurity and cloud." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

