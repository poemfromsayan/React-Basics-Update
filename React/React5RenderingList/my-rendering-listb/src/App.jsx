import List from './list.jsx'

function App() {

      const fruits = [{id: 1, name:'Apple', calories: 95},
                    {id: 2, name:'Banana', calories: 35},
                    {id: 3, name:'Cherry', calories: 71}, 
                    {id: 4, name:'Lemon',  calories: 21}, 
                    {id: 5, name:'Elderberry', calories: 67}];

      const vegetables = [{id: 6, name:'Cucumber', calories: 100},
                          {id: 7, name:'Raddish', calories: 12},
                          {id: 8, name:'Onion', calories: 94}, 
                          {id: 9, name:'Potato',  calories: 35}, 
                          {id: 10, name:'Avocado', calories: 99}];

  return (
    <>

      {fruits.length > 0 ? <List items={fruits} category="Fruits"/> : <p>No fruits available</p>}
      {vegetables.length > 0 ? <List items={vegetables} category="Vegetables"/> : <p>No vegetables available</p>}

    </>
  )

}

export default App
