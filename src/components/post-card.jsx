"use client"

import { usePosts } from "@/lib/posts-context"
import { useWallet } from "@/lib/wallet-context"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { truncateAddress } from "@/lib/utils"
import { useState } from "react"
import Link from "next/link"

export function PostCard({ post }) {
  const { likePost, addComment } = usePosts()
  const { address, getProfileByAddress } = useWallet()
  const [hasLiked, setHasLiked] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const displayName = post.nickname || truncateAddress(post.walletAddress)
  const isOwner = address === post.walletAddress
  const ethEarned = Math.floor(post.likes / 1000) * 0.1

  const handleLike = () => {
    if (!hasLiked) {
      likePost(post.id)
      setHasLiked(true)
    }
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/feed?post=${post.id}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert("Link copied to clipboard!")
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const handleSubmitComment = () => {
    if (!commentText.trim() || !address) return

    setIsSubmitting(true)
    addComment(post.id, commentText, address)
    setCommentText("")
    setIsSubmitting(false)
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Link href={`/user/${post.walletAddress}`} className="hover:underline">
              <p className="font-medium text-sm">{displayName}</p>
            </Link>
            <span className="text-muted-foreground text-sm">•</span>
            <p className="text-muted-foreground text-sm">{new Date(post.timestamp).toLocaleDateString()}</p>
          </div>

          <p className="text-foreground mb-4 leading-relaxed text-pretty">{post.text}</p>

          <div className="flex items-center gap-3 mb-4">
            <Button
              variant={hasLiked ? "secondary" : "outline"}
              size="sm"
              onClick={handleLike}
              disabled={hasLiked}
              className="gap-2"
            >
              <svg
                className={`w-4 h-4 ${hasLiked ? "fill-current" : ""}`}
                fill={hasLiked ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="font-medium">{post.likes}</span>
            </Button>

            <Button variant="outline" size="sm" onClick={() => setShowComments(!showComments)} className="gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="font-medium">{post.comments.length}</span>
            </Button>

            <Button variant="outline" size="sm" onClick={handleShare} className="gap-2 bg-transparent">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Share
            </Button>

            {isOwner && ethEarned > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm font-medium ml-auto">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
                </svg>
                {ethEarned.toFixed(1)} ETH earned
              </div>
            )}
          </div>

          {showComments && (
            <div className="mt-4 pt-4 border-t border-border space-y-4">
              {post.comments.map((comment) => {
                const commentAuthorProfile = getProfileByAddress(comment.walletAddress)
                const commentDisplayName = commentAuthorProfile.nickname || truncateAddress(comment.walletAddress)

                return (
                  <div key={comment.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Link href={`/user/${comment.walletAddress}`} className="hover:underline">
                          <p className="font-medium text-xs">{commentDisplayName}</p>
                        </Link>
                        <span className="text-muted-foreground text-xs">
                          {new Date(comment.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                )
              })}

              {address && (
                <div className="flex gap-3 mt-4">
                  <Textarea
                    placeholder="Add a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                  <Button onClick={handleSubmitComment} disabled={!commentText.trim() || isSubmitting} size="sm">
                    Post
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
