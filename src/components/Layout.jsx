import { useState } from "react"
import Authentication from "./Authentication"
import Modal from "./Modal"
import { useAuth } from "../context/AuthContext"

export default function Layout(props){
  const {children} = props
  const [showModal, setShowModal] = useState(false)
  const {globalUser, logout} = useAuth();
  const header = (
    <header>
      <div>
        <h1 className="text-gradeient">CAFFIEND</h1>
        <p>For people struggling with Caffeine addictions</p>
      </div>
      { globalUser ? (
        <button onClick={logout}>
           <p>LogOut</p>
      </button>
      ):(
        <button onClick={()=>{setShowModal(true)}}>
           <p>Sign up Free</p>
           <i className="fa-solid fa-mug-hot"></i>
      </button>
      )}
    </header>
  )
  const footer = (
        <footer>
            <p><span className="text-gradient">Caffiend</span> was made by Krish <br /><br />Check out the project on <a target="_black" href="https://github.com/krishsharma1703">GitHub</a>!</p>
        </footer>
    )

  function handleCloseModal(){
    setShowModal(false)
  }
  return (
    <>
    {showModal && (
      <Modal handleCloseModal={handleCloseModal}>
          <Authentication handleCloseModal={handleCloseModal} />
      </Modal>
    )}
    {header}
    <main> {children} </main>
    {footer}
    </>
  )
}