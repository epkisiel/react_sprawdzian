import "./IntegrientList.css";

function IntegrientList({list}){

    return(
        <div>
            <p>Integrient list:</p>
            <ul>
                {list.map((integrient,index)=><li 
                key={index} className={integrient.isPrepared&&'prepared'} >
                    {integrient.integrient}
                </li>)}
            </ul>
        </div>
    )
}
export default IntegrientList;