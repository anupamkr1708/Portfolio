import { create } from 'zustand'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

interface PortfolioState {
  videoMuted: boolean
  videoPaused: boolean
  videoProgress: number
  chatOpen: boolean
  chatMessages: ChatMessage[]
  chatLoading: boolean
  activeSection: string
  siteLoaded: boolean
  toggleMute: () => void
  togglePause: () => void
  setVideoProgress: (progress: number) => void
  openChat: () => void
  closeChat: () => void
  addMessage: (message: ChatMessage) => void
  setActiveSection: (section: string) => void
  setSiteLoaded: (loaded: boolean) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  videoMuted: true,
  videoPaused: false,
  videoProgress: 0,
  chatOpen: false,
  chatMessages: [],
  chatLoading: false,
  activeSection: 'hero',
  siteLoaded: false,
  toggleMute: () => set((state) => ({ videoMuted: !state.videoMuted })),
  togglePause: () => set((state) => ({ videoPaused: !state.videoPaused })),
  setVideoProgress: (progress) => set({ videoProgress: progress }),
  openChat: () => set({ chatOpen: true }),
  closeChat: () => set({ chatOpen: false }),
  addMessage: (message) =>
    set((state) => ({ chatMessages: [...state.chatMessages, message] })),
  setActiveSection: (section) => set({ activeSection: section }),
  setSiteLoaded: (loaded) => set({ siteLoaded: loaded }),
}))
