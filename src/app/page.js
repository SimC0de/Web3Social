"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const { address, isConnected, connect } = useWallet()
  const router = useRouter()

  useEffect(() => {
    if (isConnected && address) {
      router.push("/feed")
    }
  }, [isConnected, address, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3 text-balance">Welcome to Web3 Social</h1>
          <p className="text-muted-foreground text-lg text-balance">Connect your wallet to join the conversation</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
          <div className="flex flex-col items-center gap-4">
            <Button onClick={connect} size="lg" className="w-full">
              Connect Wallet
            </Button>
            <p className="text-sm text-muted-foreground text-center text-balance">
              By connecting, you agree to our terms and can start posting and liking content
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">Demo app - wallet connection is simulated</p>
        </div>
      </div>
    </div>
  )
}
