import React from 'react'
import Card from './componenets/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user = 'Aman' age ={18} img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRENVXFW9pdVrO-qD0Dam4rA2RP67i4o35GlUBM2Aiog&s' />


      <Card user = 'Satyam' age ={24}  img='https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE='/>
    </div>
  )
}

export default App