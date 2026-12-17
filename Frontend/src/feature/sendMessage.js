
import React from 'react'
import api from '../../utils/axios'

const sendMessage = async (payload) => {
  try {
    const { data } = await api.post('/agent/chat', payload)
    return data

  } catch (error) {
    console.error('API ERROR:', error.response?.data || error.message)

    throw error
  }
}

export default sendMessage
