import './App.css';

function App() {
  const name = "Anandu Sujakumari";
  const age = 22;
  const isStudent = true;
  const favouriteHobbies = ["Gaming", "Reading", "Coding"];
  const hobbiesList = [];
  const backgroundColor = "lightblue";
  for (let i = 0; i < favouriteHobbies.length; i++) {
    hobbiesList.push(<li key={i} className='list-group-item list-group-item-danger'>{favouriteHobbies[i]}</li>)
  }

  const showMessage = () => {
    document.getElementById("message").innerHTML = "Hello from React! I love my hobbies!";
    document.getElementById("heading").style.backgroundColor = backgroundColor;
  }
  return (
    <div className='container p-4'> 
      <div className='card mx-auto' style={{ width: '25rem'}}>
        <div className='card-body'>
          <h2 className='card-title'>{name}</h2>
          <p>Age: {age}</p>
          <p>Am I a Student currently?: {isStudent.toString()}</p>
        </div>
      </div>

      <h1 className='m-4 mb-4 rounded-3 p-3 text-center' id='heading'>My Favourite Hobbies</h1>
      <div className='row'>
        <div className='col-md-6'>
          <h5>Using Map Method:</h5>
          <ul className='list-group'>{favouriteHobbies.map((item)=>{return <li key={item} className='list-group-item list-group-item-primary'>{item}</li>})}</ul>
        </div>
        <div className='col-md-6'>
          <h5>Using For loop:</h5>
          <ul className='list-group'>{hobbiesList}</ul>
        </div>
      </div>
      <p className='text-center mt-5' id='message'>Click the button to see my enthusiasm!</p>

      
      <div className='justify-content-center d-flex m-4'>
        <button className='btn btn-primary btn-lg' onClick={showMessage}>Show Enthusiasm</button>
      </div>
    </div>
  );
}

export default App;
