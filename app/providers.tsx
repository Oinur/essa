'use client'

import { Provider } from 'react-redux'
import { store } from './store/store'
import { useEffect } from 'react'
import { initClientStore } from './store/clientStore'

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    console.log('INIT STORE')
    initClientStore()
  },[])


  return <Provider store={store}>{children}</Provider>
}