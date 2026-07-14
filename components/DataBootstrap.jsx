'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setProduct } from '@/lib/features/product/productSlice'
import { setAddress } from '@/lib/features/address/addressSlice'
import { api } from '@/lib/api'

export default function DataBootstrap({ children }) {
  const dispatch = useDispatch()

  useEffect(() => {
    const load = async () => {
      try {
        const [products, addresses] = await Promise.all([
          api.getProducts(),
          api.getAddresses('user_buyer'),
        ])
        dispatch(setProduct(products))
        dispatch(setAddress(addresses))
      } catch (err) {
        console.error('Failed to load data from MySQL API:', err.message)
      }
    }
    load()
  }, [dispatch])

  return children
}
