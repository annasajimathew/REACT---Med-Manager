import React from 'react'
import { Link } from 'react-router-dom'


function PageNotFound() {
  return (
    <div style={{height:'25%'}} className='d-flex justify-content-center align-items-center my-3 p-5 flex-column'>
      <img width={'40%'} src="https://flicka.ir/static/media/404-2.d56b4691554bbb421bb8.gif" alt="page not found" />
      <h1>404!</h1>
      <h4>Page Not Found</h4>
      <Link className='btn ' style={{backgroundColor: '#543915',color:'cornsilk'}} to={'/'}>Go to Home</Link>
    </div>
    
  )
}

export default PageNotFound