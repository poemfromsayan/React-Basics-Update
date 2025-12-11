import Student from './student.jsx'

  function App() {

  return (<>
  
    <Student name="Pantera Chill" age={30} isStudent={true}/>
    <Student name="Baldo" age={32} isStudent={false}/>
    <Student />
    <Student name={undefined} age={null} isStudent={false}/>
  
  </>);

}

export default App
