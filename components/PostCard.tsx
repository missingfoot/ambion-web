import type { Post } from "@/lib/content";
import { DownloadIcon } from "./Icons";

export default function PostCard({ post, variant = "card" }: { post: Post; variant?: "card" | "simple" }) {
  if (variant === "simple") {
    return (
      <a className="post-simple" href={post.href} target="_blank" rel="noopener noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.img} alt="" loading="lazy" />
        <div className="post-simple__body">
          <p className="post__date">{post.date}</p>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
        </div>
      </a>
    );
  }

  return (
    <article className="post">
      <a className="post__media" href={post.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.img} alt="" loading="lazy" />
      </a>
      <div className="post__body">
        <p className="post__meta">
          <span className="post__tag">{post.type}</span>
          <span className="post__date">{post.date}</span>
        </p>
        <h3>{post.title}</h3>
        <p className="post__source">{post.source}</p>
        <p className="post__excerpt">{post.excerpt}</p>
      </div>
      <div className="post__actions">
        <a className="btn btn--primary btn--lg" href={post.href} download>
          <DownloadIcon /> Download PDF
          <span className="sr-only"> – {post.title}</span>
        </a>
        <a className="btn btn--beige btn--lg" href={post.href} target="_blank" rel="noopener noreferrer">
          Open
          <span className="sr-only"> {post.title} (PDF, new tab)</span>
        </a>
      </div>
    </article>
  );
}
