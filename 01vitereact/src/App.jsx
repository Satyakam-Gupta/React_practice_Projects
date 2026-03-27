import Chai from "./chai.jsx"

function App() {
  const username = "Satyakam"
  return (
    <>
      <Chai />
      <h1>chai aur react with {username}</h1> {/*this is called evaluated expression*/}
      <p>To kaisa hai aap log</p>
    </>
  )
}

export default App
