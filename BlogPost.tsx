import { useRoute, Link } from "wouter";
import { format } from "date-fns";
import { usePost } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar } from "lucide-react";
import NotFound from "@/pages/not-found";

export default function BlogPost() {
  const [, params] = useRoute("/posts/:slug");
  const slug = params?.slug || "";
  const { data: post, isLoading } = usePost(slug);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-2xl">
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-4 w-1/4 mb-12" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen bg-background pb-20">
      <nav className="border-b sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/posts">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Posts
            </Button>
          </Link>
          <Link href="/">
            <span className="font-display font-bold text-lg cursor-pointer">Starter</span>
          </Link>
          <div className="w-[100px]"></div>
        </div>
      </nav>

      <article className="container mx-auto px-4 py-16 max-w-2xl">
        <header className="mb-10 text-center">
          {post.createdAt && (
            <div className="flex items-center justify-center text-sm text-muted-foreground mb-4">
              <Calendar className="mr-2 h-4 w-4" />
              {format(new Date(post.createdAt), 'MMMM d, yyyy')}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6">
            {post.title}
          </h1>
        </header>
        
        <div className="prose prose-lg dark:prose-invert mx-auto">
          {/* 
            In a real app, you'd use a markdown renderer here like ReactMarkdown.
            For simplicity, we're just rendering text with line breaks.
          */}
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4 text-lg leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
