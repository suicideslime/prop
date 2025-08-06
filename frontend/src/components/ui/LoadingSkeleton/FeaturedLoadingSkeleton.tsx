import React from 'react'

import Skeleton from "react-loading-skeleton"
const FeaturedLoadingSkeleton = () => {
      return (
            <div className='grid max-lg:grid-cols-2  w-full grid-cols-4 gap-4'>
                  {
                        new Array(4).fill(null).map((_, key) => (
                              <div className='' key={key}>
                                    <Skeleton borderRadius={"20px"} height={"15rem"} width={"100%"} />
                              </div>
                        ))
                  }
            </div>
      )
}

export default FeaturedLoadingSkeleton