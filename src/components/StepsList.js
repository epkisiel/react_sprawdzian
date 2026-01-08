
function StepsList({steps}){
    return(
        <>
            <div>
                <p>Steps list:</p>
                <ul>
                    {steps.map((step,index)=><li key={index}>{step}</li>)}
                </ul>
            </div>
        </>
    )
}
export default StepsList;