import React from 'react'
import { Suspense } from 'react'
import VerifyPage from './verifyStatus'

function Page() {
  return (
    <Suspense>
        <VerifyPage/>
    </Suspense>
  )
}

export default Page