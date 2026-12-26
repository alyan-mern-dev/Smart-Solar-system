import React from 'react'
import Nave from '../component/Nave'
import ScrollTop from '../component2/ScrollTop'
import SolarPl from '../component/SolarPl'

function Plan() {
  return (
     <>
     <ScrollTop />
    <Nave lightPage={true} />
    <SolarPl/>
    </>
  )
}

export default Plan
