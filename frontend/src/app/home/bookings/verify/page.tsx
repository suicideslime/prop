import React from 'react'
import { Suspense } from 'react'
import VerifyPage from '@/components/verificationPage'

function Page() {
  return (
    <Suspense>
      <VerifyPage />
    </Suspense>
  )
}

export default Page