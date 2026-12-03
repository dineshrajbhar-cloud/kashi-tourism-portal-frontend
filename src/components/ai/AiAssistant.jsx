import { useEffect, useRef, useState } from 'react'
import {
  sendAiMessage,
  getAiConversations,
  getAiConversationMessages,
  deleteAiConversation,
} from '@/services/aiService'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getToken } from '@/utils/authStorage'

import {
  Sparkles,
  History,
  PlusCircle,
  X,
  Mic,
  Send,
  Trash2,
  MessageCircle,
} from 'lucide-react'

export default function AiAssistant({ onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Namaste! 🙏 Main Kashi AI Assistant hoon. Aap Banaras ke temples, ghats aur famous places ke baare mein pooch sakte hain.',
    },
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [conversationId, setConversationId] = useState(null)
  const [conversations, setConversations] = useState([])
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [conversationToDelete, setConversationToDelete] = useState(null)

  const messagesEndRef = useRef(null)

  // Load saved conversations
  useEffect(() => {
    const loadConversations = async () => {
      if (!getToken()) {
        setConversations([])
        setHistoryLoading(false)
        return
      }

      setHistoryLoading(true)

      try {
        const data = await getAiConversations()
        setConversations(data)
      } catch (err) {
        console.error('Failed to load chat history:', err)
      } finally {
        setHistoryLoading(false)
      }
    }

    loadConversations()
  }, [])

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages, loading, error])

  // Select conversation
  const handleSelectConversation = async (selectedConversationId) => {
    if (loading) return

    setError('')
    setHistoryLoading(true)

    try {
      const data = await getAiConversationMessages(selectedConversationId)

      setMessages(
        data.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      )

      setConversationId(selectedConversationId)
      setHistoryOpen(false)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Conversation load nahi ho paayi. Please try again.',
      )
    } finally {
      setHistoryLoading(false)
    }
  }

  // Delete conversation
  const handleDeleteConversation = async () => {
    if (!conversationToDelete) return

    const selectedConversationId = conversationToDelete

    try {
      await deleteAiConversation(selectedConversationId)

      setConversations((previous) =>
        previous.filter(
          (conversation) =>
            conversation.conversationId !== selectedConversationId,
        ),
      )

      if (conversationId === selectedConversationId) {
        startNewConversation()
      }

      setConversationToDelete(null)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Conversation delete nahi ho paayi. Please try again.',
      )

      setConversationToDelete(null)
    }
  }

  // New conversation
  const startNewConversation = () => {
    if (loading) return

    setConversationId(null)
    setInput('')
    setError('')

    setMessages([
      {
        role: 'assistant',
        content:
          'Namaste! 🙏 Main Kashi AI Assistant hoon. Aap Banaras ke temples, ghats aur famous places ke baare mein pooch sakte hain.',
      },
    ])
  }

  // Send message
  const handleSubmit = async (event) => {
    event.preventDefault()

    const message = input.trim()

    if (!message || loading) return

    setError('')
    setInput('')

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: message },
    ])

    setLoading(true)

    try {
      const response = await sendAiMessage(message, conversationId)

      setConversationId(response.conversationId)

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          content: response.reply || 'Koi response nahi mila.',
        },
      ])

      if (getToken()) {
        const updatedConversations = await getAiConversations()
        setConversations(updatedConversations)
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'AI Assistant abhi response nahi de pa raha hai. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section
        className="
          fixed z-[70]
          inset-0
          sm:inset-auto
          sm:bottom-5 sm:right-5
          flex flex-col
          h-[100dvh] w-full
          sm:h-[min(680px,85vh)]
          sm:w-[min(430px,calc(100vw-32px))]
          overflow-hidden
          bg-gradient-to-br from-white/12 via-pink-50/65 to-purple-100/65
          backdrop-blur-2x1
          border border-white/60
          sm:rounded-[28px]
          shadow-[0_20px_70px_rgba(60,30,80,0.22)]
        "
        aria-label="Kashi AI Assistant"
      >
        {/* HEADER */}
        <header className="
          relative z-20 flex shrink-0 items-center justify-between
          gap-2 border-b border-purple-100/70
          bg-white/80 px-4 py-4
          backdrop-blur-xl
        ">
          <div className="flex min-w-0 items-center gap-3">
            <div className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100
              text-purple-600
            ">
              <Sparkles size={23} />
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-bold tracking-tight text-gray-900">
                Kashi AI 
              </h2>

              <p className="mt-0.5 text-xs text-gray-500">
                Your guide to Banaras
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHistoryOpen((previous) => !previous)}
              className="
                inline-flex items-center gap-1.5
                rounded-full border border-purple-200
                bg-purple-50/80 px-2.5 py-2
                text-xs font-medium text-gray-700
                transition hover:bg-purple-100
                sm:px-3
              "
            >
              <History size={14} />
              <span>History</span>
            </button>

            <button
              type="button"
              onClick={startNewConversation}
              disabled={loading}
              className="
                inline-flex items-center gap-1.5
                rounded-full border border-pink-200
                bg-pink-50/80 px-2.5 py-2
                text-xs font-medium text-gray-700
                transition hover:bg-pink-100
                disabled:opacity-50 sm:px-3
              "
            >
              <PlusCircle size={14} />
              <span>New Chat</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="
                ml-1 flex h-8 w-8 shrink-0 items-center
                justify-center rounded-full
                text-gray-500 transition
                hover:bg-gray-100 hover:text-gray-900
              "
              aria-label="Close AI Assistant"
            >
              <X size={19} />
            </button>
          </div>
        </header>

        {/* CHAT AREA */}
        <div className="
            relative flex min-h-0 flex-1 flex-col overflow-hidden
            bg-white/10 backdrop-blur-sm
          ">

          {/* HISTORY PANEL */}
          {historyOpen && (
            <aside className="
              absolute inset-0 z-30 overflow-y-auto
              bg-white/95 p-4 backdrop-blur-xl
            ">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History size={19} className="text-purple-600" />

                  <h3 className="font-bold text-gray-900">
                    Chat History
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setHistoryOpen(false)}
                  className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close chat history"
                >
                  <X size={18} />
                </button>
              </div>

              {historyLoading && (
                <p className="text-sm text-gray-500">
                  Loading conversations...
                </p>
              )}

              {!historyLoading && conversations.length === 0 && (
                <div className="flex flex-col items-center py-14 text-center">
                  <MessageCircle
                    size={35}
                    className="mb-3 text-purple-300"
                  />

                  <p className="text-sm font-medium text-gray-700">
                    No saved conversations yet.
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.conversationId}
                    className="
                      flex items-center gap-2
                      rounded-2xl border border-purple-100
                      bg-purple-50/40 p-3
                      transition hover:bg-purple-50
                    "
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectConversation(conversation.conversationId)
                      }
                      disabled={loading || historyLoading}
                      className="
                        min-w-0 flex-1 text-left
                        disabled:opacity-50
                      "
                    >
                      <span className="block truncate text-sm font-semibold text-gray-800">
                        {conversation.title || 'New Conversation'}
                      </span>

                      <span className="mt-1 block text-xs text-gray-400">
                        {conversation.updatedAt
                          ? new Date(conversation.updatedAt).toLocaleString()
                          : ''}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConversationToDelete(conversation.conversationId)
                      }
                      className="
                        rounded-xl p-2 text-red-500
                        transition hover:bg-red-50
                      "
                      aria-label="Delete conversation"
                      title="Delete conversation"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </aside>
          )}

          {/* MESSAGES */}
          <div
            className="
              flex-1 space-y-5 overflow-y-auto
              px-4 py-5 sm:px-5
            "
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
                  className={`
                    max-w-[90%] break-words
                    rounded-[20px] px-4 py-3
                    text-sm leading-7
                    ${
                      message.role === 'user'
                        ? `
                          rounded-br-md
                          bg-gradient-to-r from-purple-500 to-violet-500
                          text-white shadow-md shadow-purple-200/50
                        `
                        : `
                          rounded-bl-md border border-gray-100
                          bg-white text-gray-700
                          shadow-[0_5px_18px_rgba(0,0,0,0.07)]
                        `
                    }
                  `}
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h1 className="mb-3 text-lg font-bold text-gray-900">
                          {children}
                        </h1>
                      ),

                      h2: ({ children }) => (
                        <h2 className="mb-2 mt-4 text-base font-bold text-gray-900">
                          {children}
                        </h2>
                      ),

                      h3: ({ children }) => (
                        <h3 className="mb-2 mt-3 text-sm font-bold text-gray-900">
                          {children}
                        </h3>
                      ),

                      p: ({ children }) => (
                        <p className="my-1 leading-7">
                          {children}
                        </p>
                      ),

                      strong: ({ children }) => (
                        <strong className="font-bold">
                          {children}
                        </strong>
                      ),

                      ul: ({ children }) => (
                        <ul className="mb-3 list-disc space-y-1 pl-5">
                          {children}
                        </ul>
                      ),

                      ol: ({ children }) => (
                        <ol className="mb-3 list-decimal space-y-1 pl-5">
                          {children}
                        </ol>
                      ),

                      li: ({ children }) => (
                        <li className="leading-6">{children}</li>
                      ),
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {/* THINKING INDICATOR */}
            {loading && (
              <div className="
                inline-flex items-center gap-2
                rounded-2xl border border-purple-100
                bg-white px-4 py-3
                text-sm text-gray-500 shadow-sm
              ">
                <Sparkles size={16} className="animate-pulse text-purple-500" />
                Kashi AI is thinking...
              </div>
            )}

            {/* ERROR */}
            {error && (
              <p className="
                rounded-xl border border-red-100
                bg-red-50 p-3 text-sm text-red-600
              ">
                {error}
              </p>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* INPUT AREA */}
        <form
          onSubmit={handleSubmit}
          className="
            relative z-20 flex shrink-0 items-end gap-2
            border-t border-purple-100/70
            bg-white/90 p-3
            backdrop-blur-xl sm:p-4
          "
        >
          <div className="
            flex min-w-0 flex-1 items-end gap-1
            rounded-2xl border border-gray-200
            bg-white px-3 py-2
            shadow-sm transition
            focus-within:border-purple-300
            focus-within:ring-2 focus-within:ring-purple-100
          ">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === 'Enter' &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault()
                  event.currentTarget.form?.requestSubmit()
                }
              }}
              placeholder="Ask about Kashi..."
              rows={1}
              maxLength={2000}
              disabled={loading}
              aria-label="Message to Kashi AI"
              className="
                max-h-24 min-h-8 flex-1 resize-none
                bg-transparent py-1
                text-sm text-gray-800
                outline-none placeholder:text-gray-400
                disabled:opacity-50
              "
            />

            <button
              type="button"
              onClick={() => {
                setInput((previous) => previous)
              }}
              className="
                mb-0.5 rounded-full p-1
                text-gray-400 transition
                hover:bg-purple-50 hover:text-purple-600
              "
              aria-label="AI tools"
            >
              <Sparkles size={19} />
            </button>

            <button
              type="button"
              className="
                mb-0.5 rounded-full p-1
                text-gray-400 transition
                hover:bg-purple-50 hover:text-purple-600
              "
              aria-label="Voice input"
              title="Voice input"
              onClick={() => {
                const SpeechRecognition =
                  window.SpeechRecognition ||
                  window.webkitSpeechRecognition

                if (!SpeechRecognition) {
                  setError('Voice input is not supported in this browser.')
                  return
                }

                const recognition = new SpeechRecognition()
                recognition.lang = 'hi-IN'
                recognition.interimResults = false

                recognition.onresult = (event) => {
                  const transcript = event.results[0][0].transcript
                  setInput((previous) =>
                    previous ? `${previous} ${transcript}` : transcript,
                  )
                }

                recognition.onerror = () => {
                  setError('Voice input could not be captured. Please try again.')
                }

                recognition.start()
              }}
            >
              <Mic size={19} />
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="
              flex h-11 shrink-0 items-center justify-center gap-2
              rounded-2xl
              bg-gradient-to-r from-violet-500 to-purple-500
              px-4 text-sm font-semibold text-white
              shadow-lg shadow-purple-200/70
              transition hover:scale-[1.03]
              hover:from-violet-600 hover:to-purple-600
              active:scale-95
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            <Send size={17} />
            <span>Send</span>
          </button>
        </form>
      </section>

      {/* DELETE CONFIRMATION */}
      {conversationToDelete && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/50 p-4 backdrop-blur-sm
          "
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="
            w-full max-w-sm rounded-3xl
            border border-purple-100 bg-white
            p-6 shadow-2xl
          ">
            <div className="
              mb-4 flex h-12 w-12 items-center
              justify-center rounded-2xl
              bg-red-50 text-red-500
            ">
              <Trash2 size={22} />
            </div>

            <h3
              id="delete-dialog-title"
              className="text-lg font-bold text-gray-900"
            >
              Delete Conversation?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to permanently delete this conversation?
              All messages in this conversation will also be deleted.
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConversationToDelete(null)}
                className="
                  rounded-xl border border-gray-200
                  px-4 py-2 text-sm font-medium text-gray-600
                  transition hover:bg-gray-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteConversation}
                className="
                  rounded-xl bg-red-500
                  px-4 py-2 text-sm font-semibold text-white
                  transition hover:bg-red-600
                "
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// import { useEffect, useRef, useState } from 'react'
// import {
//   sendAiMessage,
//   getAiConversations,
//   getAiConversationMessages,
//   deleteAiConversation,
// } from '@/services/aiService'
// import ReactMarkdown from 'react-markdown'
// import remarkGfm from 'remark-gfm'
// import { getToken } from '@/utils/authStorage'

// export default function AiAssistant({ onClose }) {
//   const [messages, setMessages] = useState([
//     {
//       role: 'assistant',
//       content:
//         'Namaste! 🙏 Main Kashi AI Assistant hoon. Aap Banaras ke temples, ghats aur famous places ke baare mein pooch sakte hain.',
//     },
//   ])

//   const [input, setInput] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [conversationId, setConversationId] = useState(null)
//   const [conversations, setConversations] = useState([])
//   const [historyLoading, setHistoryLoading] = useState(false)
//   const [historyOpen, setHistoryOpen] = useState(false)
//   const [conversationToDelete, setConversationToDelete] = useState(null)

//   // Auto-scroll reference
//   const messagesEndRef = useRef(null)

//   // Load saved conversations only for authenticated users
//   useEffect(() => {
//     const loadConversations = async () => {
//       if (!getToken()) {
//         setConversations([])
//         setHistoryLoading(false)
//         return
//       }

//       setHistoryLoading(true)

//       try {
//         const data = await getAiConversations()
//         setConversations(data)
//       } catch (err) {
//         console.error('Failed to load chat history:', err)
//       } finally {
//         setHistoryLoading(false)
//       }
//     }

//     loadConversations()
//   }, [])

//   // Automatically scroll to the latest content
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({
//       behavior: 'smooth',
//       block: 'end',
//     })
//   }, [messages, loading, error])

//   const handleSelectConversation = async (selectedConversationId) => {
//     if (loading) return

//     setError('')
//     setHistoryLoading(true)

//     try {
//       const data = await getAiConversationMessages(selectedConversationId)

//       setMessages(
//         data.map((message) => ({
//           role: message.role,
//           content: message.content,
//         })),
//       )

//       setConversationId(selectedConversationId)
//       setHistoryOpen(false)
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           'Conversation load nahi ho paayi. Please try again.',
//       )
//     } finally {
//       setHistoryLoading(false)
//     }
//   }

//   const handleDeleteConversation = async () => {
//     if (!conversationToDelete) return

//     const selectedConversationId = conversationToDelete

//     try {
//       await deleteAiConversation(selectedConversationId)

//       setConversations((previous) =>
//         previous.filter(
//           (conversation) =>
//             conversation.conversationId !== selectedConversationId,
//         ),
//       )

//       if (conversationId === selectedConversationId) {
//         startNewConversation()
//       }

//       setConversationToDelete(null)
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           'Conversation delete nahi ho paayi. Please try again.',
//       )

//       setConversationToDelete(null)
//     }
//   }

//   const startNewConversation = () => {
//     if (loading) return

//     setConversationId(null)
//     setInput('')
//     setError('')

//     setMessages([
//       {
//         role: 'assistant',
//         content:
//           'Namaste! 🙏 Main Kashi AI Assistant hoon. Aap Banaras ke temples, ghats aur famous places ke baare mein pooch sakte hain.',
//       },
//     ])
//   }

//   const handleSubmit = async (event) => {
//     event.preventDefault()

//     const message = input.trim()

//     if (!message || loading) return

//     setError('')
//     setInput('')

//     // Show the user's message immediately
//     setMessages((previous) => [
//       ...previous,
//       { role: 'user', content: message },
//     ])

//     setLoading(true)

//     try {
//       const response = await sendAiMessage(message, conversationId)

//       setConversationId(response.conversationId)

//       // Append the AI response to the existing messages
//       setMessages((previous) => [
//         ...previous,
//         {
//           role: 'assistant',
//           content: response.reply || 'Koi response nahi mila.',
//         },
//       ])

//       // Refresh saved history only for authenticated users
//       if (getToken()) {
//         const updatedConversations = await getAiConversations()
//         setConversations(updatedConversations)
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           'AI Assistant abhi response nahi de pa raha hai. Please try again.',
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <section
//       className="fixed bottom-5 right-5 z-[60] flex h-[min(600px,80vh)] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-2xl"
//       aria-label="Kashi AI Assistant"
//     >
//       <header className="flex items-center justify-between bg-orange-700 px-4 py-4 text-white">
//         <div>
//           <h2 className="font-semibold">✨ Kashi AI Assistant</h2>
//           <p className="mt-1 text-xs text-orange-100">
//             Your guide to Banaras
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => setHistoryOpen((previous) => !previous)}
//             className="rounded-lg px-3 py-2 text-sm text-white hover:bg-orange-600"
//           >
//             History
//           </button>

//           <button
//             type="button"
//             onClick={startNewConversation}
//             disabled={loading}
//             className="rounded-lg px-3 py-2 text-sm text-white hover:bg-orange-600 disabled:opacity-50"
//           >
//             New Chat
//           </button>

//           <button
//             type="button"
//             onClick={onClose}
//             className="rounded-lg px-3 py-1 text-xl hover:bg-orange-600"
//             aria-label="Close AI Assistant"
//           >
//             ×
//           </button>
//         </div>
//       </header>

//       <div className="relative flex-1 overflow-hidden bg-orange-50/50">
//         {historyOpen && (
//           <aside className="absolute inset-0 z-10 overflow-y-auto border-r border-orange-100 bg-white p-4">
//             <div className="mb-4 flex items-center justify-between">
//               <h3 className="font-semibold text-gray-900">
//                 Chat History
//               </h3>

//               <button
//                 type="button"
//                 onClick={() => setHistoryOpen(false)}
//                 className="rounded-lg px-3 py-1 text-gray-600 hover:bg-gray-100"
//                 aria-label="Close chat history"
//               >
//                 ×
//               </button>
//             </div>

//             {historyLoading && (
//               <p className="text-sm text-gray-500">
//                 Loading conversations...
//               </p>
//             )}

//             {!historyLoading && conversations.length === 0 && (
//               <p className="text-sm text-gray-500">
//                 No saved conversations yet.
//               </p>
//             )}

//             <div className="space-y-2">
//               {conversations.map((conversation) => (
//                 <div
//                   key={conversation.conversationId}
//                   className="flex items-center gap-2 rounded-xl border border-orange-100 p-3"
//                 >
//                   <button
//                     type="button"
//                     onClick={() =>
//                       handleSelectConversation(conversation.conversationId)
//                     }
//                     disabled={loading || historyLoading}
//                     className="min-w-0 flex-1 text-left text-sm text-gray-800 hover:text-orange-700 disabled:opacity-50"
//                   >
//                     <span className="block truncate font-medium">
//                       {conversation.title || 'New Conversation'}
//                     </span>

//                     <span className="mt-1 block text-xs text-gray-400">
//                       {conversation.updatedAt
//                         ? new Date(conversation.updatedAt).toLocaleString()
//                         : ''}
//                     </span>
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setConversationToDelete(conversation.conversationId)
//                     }
//                     className="rounded-lg px-2 py-1 text-sm text-red-600 hover:bg-red-50"
//                     aria-label="Delete conversation"
//                     title="Delete conversation"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </aside>
//         )}

//         {/* Scrollable chat messages */}
//         <div
//           className="h-full space-y-4 overflow-y-auto p-4"
//           aria-live="polite"
//         >
//           {messages.map((message, index) => (
//             <div
//               key={`${message.role}-${index}`}
//               className={`flex ${
//                 message.role === 'user' ? 'justify-end' : 'justify-start'
//               }`}
//             >
//               <div
//                 className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${
//                   message.role === 'user'
//                     ? 'rounded-br-sm bg-orange-700 text-white'
//                     : 'rounded-bl-sm border border-orange-100 bg-white text-gray-800 shadow-sm'
//                 }`}
//               >
//                 <ReactMarkdown
//                   remarkPlugins={[remarkGfm]}
//                   components={{
//                     h1: ({ children }) => (
//                       <h1 className="mb-3 text-lg font-bold text-gray-900">
//                         {children}
//                       </h1>
//                     ),
//                     h2: ({ children }) => (
//                       <h2 className="mb-2 mt-4 text-base font-bold text-gray-900">
//                         {children}
//                       </h2>
//                     ),
//                     h3: ({ children }) => (
//                       <h3 className="mb-2 mt-3 text-sm font-bold text-gray-900">
//                         {children}
//                       </h3>
//                     ),
//                     p: ({ children }) => (
//                       <p className="my-1 leading-6">
//                         {children}
//                       </p>
//                     ),
//                     strong: ({ children }) => (
//                       <strong className="font-bold text-gray-900">
//                         {children}
//                       </strong>
//                     ),
//                     ul: ({ children }) => (
//                       <ul className="mb-3 list-disc space-y-1 pl-5">
//                         {children}
//                       </ul>
//                     ),
//                     ol: ({ children }) => (
//                       <ol className="mb-3 list-decimal space-y-1 pl-5">
//                         {children}
//                       </ol>
//                     ),
//                     li: ({ children }) => (
//                       <li className="leading-6">{children}</li>
//                     ),
//                   }}
//                 >
//                   {message.content}
//                 </ReactMarkdown>
//               </div>
//             </div>
//           ))}

//           {loading && (
//             <div className="rounded-xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
//               Kashi AI is thinking...
//             </div>
//           )}

//           {error && (
//             <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
//               {error}
//             </p>
//           )}

//           {/* Auto-scroll target: keep this after all chat content */}
//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {conversationToDelete && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
//           role="dialog"
//           aria-modal="true"
//           aria-labelledby="delete-dialog-title"
//         >
//           <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
//             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl text-red-600">
//               🗑️
//             </div>

//             <h3
//               id="delete-dialog-title"
//               className="text-lg font-bold text-gray-900"
//             >
//               Delete Conversation?
//             </h3>

//             <p className="mt-2 text-sm leading-6 text-gray-600">
//               Are you sure you want to permanently delete this conversation?
//               All messages in this conversation will also be deleted.
//               This action cannot be undone.
//             </p>

//             <div className="mt-6 flex justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={() => setConversationToDelete(null)}
//                 className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="button"
//                 onClick={handleDeleteConversation}
//                 className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <form
//         onSubmit={handleSubmit}
//         className="flex items-end gap-2 border-t border-orange-100 bg-white p-3"
//       >
//         <textarea
//           value={input}
//           onChange={(event) => setInput(event.target.value)}
//           onKeyDown={(event) => {
//             if (
//               event.key === 'Enter' &&
//               !event.shiftKey &&
//               !event.nativeEvent.isComposing
//             ) {
//               event.preventDefault()
//               event.currentTarget.form?.requestSubmit()
//             }
//           }}
//           placeholder="Ask about Kashi..."
//           rows={1}
//           maxLength={2000}
//           disabled={loading}
//           aria-label="Message to Kashi AI"
//           className="max-h-24 min-h-11 flex-1 resize-y rounded-xl border border-gray-300 px-3 py-3 text-sm outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600 disabled:bg-gray-100"
//         />

//         <button
//           type="submit"
//           disabled={loading || !input.trim()}
//           className="rounded-xl bg-orange-700 px-4 py-3 text-sm font-medium text-white transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           Send
//         </button>
//       </form>
//     </section>
//   )
// }
