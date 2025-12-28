import { Link } from "wouter";
import { format } from "date-fns";
import { usePosts } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";

export default function BlogList() {
  const { data: posts, isLoading } = usePosts();
  
  // Filter for published posts only in public view
  const publishedPosts = posts?.filter(post => post.published) || [];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <span className="font-display font-bold text-lg">Blog</span>
          <div className="w-[70px]"></div> {/* Spacer for alignment */}
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Latest Writings</h1>
          <p className="text-muted-foreground">Thoughts, updates, and tutorials.</p>
        </div>

        {isLoading ? (
          <div className="space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-24 w-full" />
              </div>
            ))}
          </div>
        ) : publishedPosts.length === 0 ? (
          <div className="text-center py-20 border rounded-2xl bg-secondary/30">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-medium mb-2">No posts yet</h3>
            <p className="text-muted-foreground">Check back soon for new content.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {publishedPosts.map((post) => (
              <article key={post.id} className="group relative">
                <Link href={`/posts/${post.slug}`} className="block">
                  <div className="flex items-center text-sm text-muted-foreground mb-3 space-x-4">
                    {post.createdAt && (
                      <span className="flex items-center">
                        <Clock className="mr-1.5 h-3.5 w-3.5" />
                        {format(new Date(post.createdAt), 'MMMM d, yyyy')}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-display font-bold mb-3 group-hover:text-primary/80 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.content.slice(0, 200)}...
                  </p>
                  <div className="mt-4 text-primary font-medium text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                    Read more <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
