import { usePosts } from "@/hooks/use-posts";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Eye, TrendingUp, Calendar } from "lucide-react";

export default function DashboardOverview() {
  const { data: posts } = usePosts();
  
  const totalPosts = posts?.length || 0;
  const publishedPosts = posts?.filter(p => p.published).length || 0;
  const draftPosts = totalPosts - publishedPosts;

  return (
    <div className="flex min-h-screen bg-secondary/10">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-3xl font-display font-bold mb-8">Dashboard</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            title="Total Posts" 
            value={totalPosts} 
            icon={<FileText className="h-5 w-5 text-blue-500" />} 
          />
          <StatCard 
            title="Published" 
            value={publishedPosts} 
            icon={<Eye className="h-5 w-5 text-green-500" />} 
          />
          <StatCard 
            title="Drafts" 
            value={draftPosts} 
            icon={<Calendar className="h-5 w-5 text-orange-500" />} 
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="h-96">
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-[300px] text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="h-10 w-10 mx-auto mb-3 opacity-20" />
                <p>Analytics not connected</p>
              </div>
            </CardContent>
          </Card>

          <Card className="h-96">
             <CardHeader>
              <CardTitle className="text-lg">Quick Tips</CardTitle>
            </CardHeader>
             <CardContent>
               <ul className="space-y-4 text-sm text-muted-foreground">
                 <li className="flex gap-3">
                   <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">1</div>
                   <p>Use clear, descriptive slugs for better SEO ranking.</p>
                 </li>
                 <li className="flex gap-3">
                   <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">2</div>
                   <p>Markdown is supported for all post content. Use headers to structure your text.</p>
                 </li>
                 <li className="flex gap-3">
                   <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">3</div>
                   <p>Draft posts are only visible in the dashboard, not on the public site.</p>
                 </li>
               </ul>
             </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: number, icon: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-display font-bold">{value}</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
