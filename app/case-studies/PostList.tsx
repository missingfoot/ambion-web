"use client";

import { useMemo, useState } from "react";
import PostCard from "@/components/PostCard";
import { SearchIcon } from "@/components/Icons";
import { POSTS, type PostType } from "@/lib/content";

const FILTERS: ("All posts" | PostType)[] = ["All posts", "Case Studies", "White Papers", "Blog Posts"];
const PAGE = 8; // 1 two-column feature + 7 cards = three full rows

export default function PostList() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All posts");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter(
      (p) =>
        (filter === "All posts" || p.type === filter) &&
        (!q || [p.title, p.excerpt, p.source].some((s) => s.toLowerCase().includes(q))),
    );
  }, [filter, query]);

  const [first, ...rest] = results.slice(0, shown);

  return (
    <>
      <div className="filter-bar">
        <div className="container filter-bar__inner">
          <div className="filter-bar__tabs" role="group" aria-label="Filter posts">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`chip${f === filter ? " is-active" : ""}`}
                aria-pressed={f === filter}
                onClick={() => {
                  setFilter(f);
                  setShown(PAGE);
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <label className="filter-bar__search">
            <SearchIcon size={20} />
            <span className="sr-only">Search posts</span>
            <input
              type="search"
              placeholder="Search posts…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(PAGE);
              }}
            />
          </label>
        </div>
      </div>

      <section className="posts" id="posts">
        <div className="container">
          {results.length === 0 ? (
            <p className="posts__empty">No posts match your search.</p>
          ) : (
            <div className="posts__grid">
              {first && <PostCard post={first} variant="feature" />}
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
          <div className="posts__more">
            {shown < results.length && (
              <button className="btn btn--primary btn--lg" onClick={() => setShown((n) => n + 6)}>
                Load more
              </button>
            )}
            <a className="btn btn--beige btn--lg" href="#main">
              Back to top
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
