import { db } from "@/db";
import { users, posts } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function Home() {
  const allUsers = await db.select().from(users).limit(5);

  const allPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      content: posts.content,
      createdAt: posts.createdAt,
      author: {
        name: users.name,
        email: users.email,
      },
    })
    .from(posts)
    .leftJoin(users, eq(posts.authorId, users.id))
    .limit(5);

  return (
    <main className="flex min-h-screen flex-col items-center p-8 md:p-24">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Next.js + Supabase + Drizzle
          </h1>
          <p className="text-muted-foreground">
            Your base project is ready to go!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Setup Status</h2>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>Drizzle ORM configured</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>Supabase clients ready</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>API routes created</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted rounded">
              <p className="text-sm font-medium mb-2">
                Database Users: {allUsers.length}
              </p>
              <p className="text-sm text-muted-foreground">Auth Status: </p>
            </div>
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Quick Start</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Environment variables are set</li>
              <li>Run the SQL script to create tables</li>
              <li>Use API routes at /api/users and /api/posts</li>
              <li>Start building your features!</li>
            </ol>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Users ({allUsers.length})
          </h2>
          <div className="space-y-3">
            {allUsers.map((user) => (
              <div
                key={user.id}
                className="p-3 bg-muted rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{user.name || "Anonymous"}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
            {allUsers.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No users yet. Run the SQL script to add sample data.
              </p>
            )}
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Recent Posts ({allPosts.length})
          </h2>
          <div className="space-y-4">
            {allPosts.map((post) => (
              <div key={post.id} className="p-4 bg-muted rounded space-y-2">
                <h3 className="font-semibold text-lg">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.content}
                </p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>By {post.author?.name || "Unknown"}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {allPosts.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No posts yet. Run the SQL script to add sample data.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
