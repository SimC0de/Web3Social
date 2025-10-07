"use client"

import { createContext, useContext, useState } from "react"

const WalletContext = createContext(undefined)

export function WalletProvider({ children }) {
  const [address, setAddress] = useState(null)
  const [profile, setProfile] = useState({ nickname: "", bio: "" })
  const [allProfiles, setAllProfiles] = useState({})

  const connect = () => {
    // Generate a mock wallet address
    const mockAddress = `0x${Math.random().toString(16).slice(2, 10)}${Math.random()
      .toString(16)
      .slice(2, 10)}${Math.random().toString(16).slice(2, 10)}${Math.random()
      .toString(16)
      .slice(2, 10)}`
    setAddress(mockAddress)
  }

  const disconnect = () => {
    setAddress(null)
    setProfile({ nickname: "", bio: "" })
  }

  const updateProfile = (newProfile) => {
    setProfile(newProfile)
    if (address) {
      setAllProfiles((prev) => ({ ...prev, [address]: newProfile }))
    }
  }

  const getProfileByAddress = (addr) => {
    return allProfiles[addr] || { nickname: "", bio: "" }
  }

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected: !!address,
        connect,
        disconnect,
        profile,
        updateProfile,
        getProfileByAddress,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    // throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
