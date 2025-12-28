import { usePosts, useCreatePost, useUpdatePost, useDeletePost } from "@/hooks/use-posts";
import { Sidebar } from "@/components/Sidebar";
import { PostForm } from "@/components/PostForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Link } from "wouter";

export default function DashboardPosts() {
  const { data: posts, isLoading } = usePosts();
  const createPost = useCreatePost();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();
  const { toast } = useToast();

  const handleCreate = async (data: any) => {
    try {
      await createPost.mutateAsync(data);
      toast({ title: "Success", description: "Post created successfully" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleUpdate = async (id: number, data: any) => {
    try {
      await updatePost.mutateAsync({ id, ...data });
      toast({ title: "Success", description: "Post updated successfully" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost.mutateAsync(id);
        toast({ title: "Success", description: "Post deleted" });
      } catch (err: any) {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-secondary/10">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Posts</h1>
            <p className="text-muted-foreground mt-1">Manage your blog content</p>
          </div>
          <PostForm 
            trigger={
              <Button>
                <Plus className="mr-2 h-4 w-4" /> New Post
              </Button>
            }
            onSubmit={handleCreate}
            isSubmitting={createPost.isPending}
            title="Create New Post"
          />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="bg-background rounded-xl border shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-secondary/50 text-left text-sm font-medium text-muted-foreground">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {posts?.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                      No posts yet. Create your first one!
                    </td>
                  </tr>
                )}
                {posts?.map((post) => (
                  <tr key={post.id} className="group hover:bg-secondary/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium">{post.title}</div>
                      <div className="text-sm text-muted-foreground truncate max-w-[300px]">
                        /{post.slug}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={post.published ? "default" : "secondary"}>
                        {post.published ? "Published" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {post.createdAt && format(new Date(post.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link href={`/posts/${post.slug}`}>
                        <Button variant="ghost" size="icon" title="View Public">
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </Link>
                      
                      <PostForm 
                        post={post}
                        trigger={
                          <Button variant="ghost" size="icon" title="Edit">
                            <Pencil className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        }
                        onSubmit={(data) => handleUpdate(post.id, data)}
                        isSubmitting={updatePost.isPending}
                        title="Edit Post"
                      />
                      
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(post.id)}
                        disabled={deletePost.isPending}
                        className="hover:text-destructive hover:bg-destructive/10"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
