import logo from './logo.svg';
import './App.css';
import IntegrientList from './components/IntegrientList';
import RecipeTitle from './components/RecipeTitle';
import StepsList from './components/StepsList';

function App() {
  let recipe={
    title:"Recipe",
    rate:4.1,
    reviews:['Review 1','Review 2','Review 3'],
    integrients:[
      {integrient:"Integrient 1",isPrepared:true},
      {integrient:"Integrient 2",isPrepared:false},
      {integrient:"Integrient 3",isPrepared:true},
      {integrient:"Integrient 4",isPrepared:false},
      {integrient:"Integrient 5",isPrepared:false}
    ],
    steps:['Step 1', 'Step 2', 'Step 3','Step 4']
  }

  return (
    <div className="app" >
      <img src={logo} className="App-logo" alt="logo" />
      <RecipeTitle title={recipe.title} rate={recipe.rate} reviews={recipe.reviews}/>
      
      <IntegrientList list={recipe.integrients} />
      
      <StepsList steps={recipe.steps}/>
    </div>
  );
}

export default App;
