import React from 'react'
import Nave from '../component/Nave'
import Solarpl from '../component/Solarpl'
import ScrollTop from '../component2/ScrollTop'

function Plan() {
  return (
     <>
     <ScrollTop />
    <Nave lightPage={true} />
    <Solarpl/>
    </>
  )
}

export default Plan