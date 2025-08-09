import React from 'react'
import { Suspense } from 'react'
import VerifyStatus from './verifyStatus'

function Page() {
  return (
    <Suspense>
      <VerifyStatus/>
    </Suspense>
  )
}

export default Page