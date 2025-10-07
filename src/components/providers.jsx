"use client"

import React from "react"
import { PostsProvider } from "@/lib/posts-context"
import { WalletProvider } from "@/lib/wallet-context"

export function Providers({ children }) {
  return (
    <WalletProvider>
      <PostsProvider>{children}</PostsProvider>
    </WalletProvider>
  )
}
