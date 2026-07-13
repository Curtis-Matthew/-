"use client";

import { useEffect, useState } from "react";
import articles from "./articles.json";
import directKeyMetrics from "./directKeyMetrics.json";

type Article = {
  date: string;
  outlet: string;
  title: string;
  type: string;
  topic: string;
  region: string;
  url: string;
};

type MetricRow = Record<string, string>;

type ArticleItem = {
  kind: "article";
  id: string;
  article: Article;
};

type MetricItem = {
  kind: "metric";
  id: string;
  metric: MetricRow;
  text: string;
};

type ContentItem = ArticleItem | MetricItem;

type DotPosition = {
  left: number;
  top: number;
};

const articleList = articles as Article[];
const metricRows = directKeyMetrics as MetricRow[];

const articleItems: ArticleItem[] = articleList.map((article, index) => ({
  kind: "article",
  id: `article-${index + 1}`,
  article,
}));

const metricItems: MetricItem[] = metricRows.map((metric, index) => ({
  kind: "metric",
  id: `metric-${index + 1}`,
  metric,
  text: formatMetricAsPlainText(metric),
}));

const contentItems: ContentItem[] = [...articleItems, ...metricItems];

function formatMetricAsPlainText(metric: MetricRow): string {
  return Object.entries(metric)
    .filter(([, value]) => value.trim().length > 0)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

function makePositions(count: number): DotPosition[] {
  return Array.from({ length: count }, () => ({
    left: 2 + Math.random() * 94,
    top: 4 + Math.random() * 90,
  }));
}

function ContentPane({ item }: { item: ContentItem }) {
  if (item.kind === "article") {
    return (
      <iframe
        className="article-frame"
        referrerPolicy="no-referrer-when-downgrade"
        src={item.article.url}
        title={item.article.title}
      />
    );
  }

  return (
    <div className="text-pane">
      <pre className="plain-text-content">{item.text}</pre>
    </div>
  );
}

export default function Home() {
  const [positions, setPositions] = useState<DotPosition[]>([]);
  const [activeItem, setActiveItem] = useState<ContentItem | null>(null);

  useEffect(() => {
    setPositions(makePositions(contentItems.length));
  }, []);

  return (
    <main className="article-stage">
      {activeItem ? (
        <button
          aria-label="Close panel"
          className="close-button"
          onClick={() => setActiveItem(null)}
          type="button"
        >
          x
        </button>
      ) : null}

      <section className="button-field" data-active={Boolean(activeItem)}>
        {positions.map((position, index) => {
          const item = contentItems[index];

          return (
            <button
              aria-label={`Open ${item.id}`}
              className="article-dot"
              data-kind={item.kind}
              key={item.id}
              onClick={() => setActiveItem(item)}
              style={{
                left: `${position.left}%`,
                top: `${position.top}%`,
              }}
              type="button"
            />
          );
        })}
      </section>

      {activeItem ? (
        <aside className="content-pane">
          <ContentPane item={activeItem} />
        </aside>
      ) : null}
    </main>
  );
}
