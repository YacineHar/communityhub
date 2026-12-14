const API_URL = import.meta.env.VITE_API_URL
const PROJECT_KEY = import.meta.env.VITE_PROJECT_KEY

function getHeaders() {
  const headers = {
    'Content-Type': 'application/json',
    'X-Project-Key': PROJECT_KEY
  }

  const token = localStorage.getItem('token')
  if (token) {
    headers['X-Auth-Token'] = token
  }

  return headers
}

export async function apiGet(url) {
  const response = await fetch(API_URL + url, {
    headers: getHeaders()
  })
  const result = await response.json()

  if (!response.ok || result.success === false) {
    let message = result.message
    if (result.errors && Object.values(result.errors).length > 0) {
      message = Object.values(result.errors).join(' / ')
    }
    throw new Error(message)
  }

  return result
}

export async function apiPost(url, data) {
  const response = await fetch(API_URL + url, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data)
  })
  const result = await response.json()

  if (!response.ok || result.success === false) {
    let message = result.message
    if (result.errors && Object.values(result.errors).length > 0) {
      message = Object.values(result.errors).join(' / ')
    }
    throw new Error(message)
  }

  return result
}
