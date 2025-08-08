import React from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'
function VerificationPage() {

  return (
    <div className='flex justify-center items-center h-screen'> 
        <CheckCircle className='w-[50px] h-[50px] justify-center  text-blue-700 items-center animate-pop'></CheckCircle>
        <p className='justify-center items-center text-blue-700 animate-pop'> Payment successful</p>
    </div>
  )
}

export default VerificationPage