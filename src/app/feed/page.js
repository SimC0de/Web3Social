"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { usePosts } from "@/lib/posts-context"
import { PostCard } from "@/components/post-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function FeedPage() {
  const { isConnected } = useWallet()
  const router = useRouter()
  const { posts } = usePosts()

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  if (!isConnected) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Feed</h2>
            <p className="text-muted-foreground">Latest posts from the community</p>
          </div>

          {posts.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-4">
                <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-6 text-balance">
                Be the first to share something with the community
              </p>
              <Link href="/create">
                <Button>Create First Post</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
