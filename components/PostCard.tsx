import type { Post } from "@/lib/content";
import { ArrowRight } from "./Icons";

export default function PostCard({ post, variant = "card" }: { post: Post; variant?: "card" | "simple" | "feature" }) {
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
    <article className={`post post--${variant}`}>
      <div className="post__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.img} alt="" loading="lazy" />
      </div>
      <div className="post__body">
        <p className="post__date">
          {post.date} <span className="post__type">· {post.type}</span>
        </p>
        <h3>{post.title}</h3>
        <p className="post__source">{post.source}</p>
        <p className="post__excerpt">{post.excerpt}</p>
      </div>
      <a className="post__cta" href={post.href} target="_blank" rel="noopener noreferrer">
        Continue reading <ArrowRight />
        <span className="sr-only"> – {post.title} (PDF)</span>
      </a>
    </article>
  );
}
