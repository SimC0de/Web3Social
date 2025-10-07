"use client"

import { createContext, useContext, useState } from "react"

const PostsContext = createContext(undefined)

const INITIAL_POSTS = [
  {
    id: "1",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    nickname: "CryptoBuilder",
    text: "Just deployed my first smart contract on Base! The future of Web3 is here and it's amazing. Can't wait to see what we build together.",
    likes: 234,
    timestamp: Date.now() - 3600000 * 5,
    comments: [
      {
        id: "c1",
        walletAddress: "0x8Ba1f109551bD432803012645Ac136ddd64DBA72",
        text: "Congrats! What does it do?",
        timestamp: Date.now() - 3600000 * 4,
      },
    ],
  },
  {
    id: "2",
    walletAddress: "0x8Ba1f109551bD432803012645Ac136ddd64DBA72",
    nickname: "Web3Warrior",
    text: "Web3 social is the future. No more centralized platforms controlling our data. Power to the people!",
    likes: 567,
    timestamp: Date.now() - 3600000 * 12,
    comments: [],
  },
  {
    id: "3",
    walletAddress: "0x3Cd751E6b0078Be393132286c442345e5DC49699",
    nickname: "DeFiDev",
    text: "GM everyone! Building in public is the best way to learn. What are you all working on today?",
    likes: 892,
    timestamp: Date.now() - 3600000 * 24,
    comments: [
      {
        id: "c2",
        walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
        text: "Working on a new DeFi protocol!",
        timestamp: Date.now() - 3600000 * 23,
      },
      {
        id: "c3",
        walletAddress: "0x8Ba1f109551bD432803012645Ac136ddd64DBA72",
        text: "Building a Web3 social app, obviously 😄",
        timestamp: Date.now() - 3600000 * 22,
      },
    ],
  },
  {
    id: "4",
    walletAddress: "0x9f2df0fed2c77648de5860a4cc508cd0818c85b8",
    nickname: "AIEnthusiast",
    text: "The intersection of AI and blockchain is going to be wild. Imagine decentralized AI models owned by the community.",
    likes: 1045,
    timestamp: Date.now() - 3600000 * 48,
    comments: [
      {
        id: "c4",
        walletAddress: "0x3Cd751E6b0078Be393132286c442345e5DC49699",
        text: "This is the way! Decentralized everything.",
        timestamp: Date.now() - 3600000 * 47,
      },
    ],
  },
  {
    id: "5",
    walletAddress: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
    nickname: "NFTArtist",
    text: "Just minted my first NFT collection! Check it out and let me know what you think. Art meets technology.",
    likes: 423,
    timestamp: Date.now() - 3600000 * 72,
    comments: [],
  },
]

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(INITIAL_POSTS)

  const addPost = (text, walletAddress, nickname) => {
    const newPost = {
      id: Date.now().toString(),
      walletAddress,
      nickname: nickname || walletAddress,
      text,
      likes: 0,
      timestamp: Date.now(),
      comments: [],
    }
    setPosts((prev) => [newPost, ...prev])
  }

  const likePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, likes: post.likes + 1 } : post))
    )
  }

  const addComment = (postId, text, walletAddress) => {
    const newComment = {
      id: Date.now().toString(),
      walletAddress,
      text,
      timestamp: Date.now(),
    }
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, newComment] } : post
      )
    )
  }

  return (
    <PostsContext.Provider value={{ posts, addPost, likePost, addComment }}>
      {children}
    </PostsContext.Provider>
  )
}

export function usePosts() {
  const context = useContext(PostsContext)
  if (context === undefined) {
    throw new Error("usePosts must be used within a PostsProvider")
  }
  return context
}
