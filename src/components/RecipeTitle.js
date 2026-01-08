import './RecipeTitle.css';

function RecipeTitle({title,rate, reviews}){
    return(
        <>
            <h1 className="Title">{title}</h1>

            <p>Rate: <span className={rate>3.5?'green':'red'}>{rate}</span></p>

            <div><p>Reviews ({reviews.length})</p>
                <ul>
                    {reviews.map((review,index)=><li key={index}>{review}</li>)}
                </ul>
            </div>
        </>
    )
}
export default RecipeTitle;