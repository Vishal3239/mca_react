
import './App.css'
import About from './components/about';
import Education from './components/Education';
import Work_exp from './Work_exp';
import Skill from './Skill';
import Name from './Name';


function App() {


  return (
    <div class="resume-container">
        <Name/>
        <About/>
        <Education/>
        <Work_exp/>
        <Skill/>
    </div>
   
  );
}

export default App
