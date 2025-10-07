"use client"

import React from "react"
import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { usePosts } from "@/lib/posts-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function CreatePostPage() {
  const { address, isConnected, profile } = useWallet()
  const router = useRouter()
  const { addPost } = usePosts()
  const [text, setText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  const handleSubmit = async => {
    e.preventDefault()
    if (!text.trim() || !address) return

    setIsSubmitting(true)
    addPost(text, address, profile.nickname)
    setText("")
    setIsSubmitting(false)
    router.push("/feed")
  }

  if (!isConnected) {
    return null
  }

  const displayName = profile.nickname || "Anonymous User"

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
          <div className="mb-8">
            <Link href="/feed">
              <Button variant="ghost" size="sm" className="mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Feed
              </Button>
            </Link>
            <h2 className="text-2xl font-bold mb-2">Create Post</h2>
            <p className="text-muted-foreground">Share your thoughts with the community</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="post-text" className="block text-sm font-medium mb-2">
                  {"What's on your mind?"}
                </label>
                <Textarea
                  id="post-text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share your thoughts with the community..."
                  className="min-h-[200px] resize-none"
                  required
                />
                <p className="text-sm text-muted-foreground mt-2">{text.length} characters</p>
              </div>

              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-1">Posting as:</p>
                <p className="text-sm font-medium">{displayName}</p>
              </div>

              <div className="flex gap-3">
                <Button type="submit" disabled={!text.trim() || isSubmitting} className="flex-1">
                  {isSubmitting ? "Publishing..." : "Publish Post"}
                </Button>
                <Link href="/feed">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}
