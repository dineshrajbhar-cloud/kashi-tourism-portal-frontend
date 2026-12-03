import { api } from './api'

export const sendAiMessage = async (message, conversationId = null) => {
  const response = await api.post('/ai/chat', {
    message,
    conversationId,
  })

  return response.data
}

export const getAiConversations = async () => {
  const response = await api.get('/ai/conversations')
  return response.data
}

export const getAiConversationMessages = async (conversationId) => {
  const response = await api.get(
    `/ai/conversations/${conversationId}/messages`,
  )

  return response.data
}

export const deleteAiConversation = async (conversationId) => {
  await api.delete(`/ai/conversations/${conversationId}`)
}



// import { api } from './api'

// export const sendAiMessage = async (message, conversationId = null) => {
//   const response = await api.post('/ai/chat', {
//     message,
//     conversationId,
//   })

//   return response.data
// }
