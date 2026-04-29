import './App.css'
import { agents } from "./policyData"
import { getBookOfBusiness } from './policyService';
import { PolicyTable } from './PolicyTable'

function App() {
  return (
    <>
      <div>
        {Object.keys(agents).map((a) => (
          <PolicyTable data={getBookOfBusiness(a)} />
        ))}
      </div>


      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
