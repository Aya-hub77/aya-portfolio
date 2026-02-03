import React, {useState} from 'react'
import Main from '../Components/Main'
import Me from '../Components/Me'

const Home = () => {
    const [show, setShow] = useState(false);
   return (
      <div>
        <Main show={show} setShow={setShow}/>
        <Me show={show} setShow={setShow} />
      </div>
   )
}
export default Home