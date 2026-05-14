
import Child from './Child'

const Parent=()=>{
    const userName = 'joys'
    const age = 50 

    return(
        <>
        <h1>Parent component</h1>
         <Child  name={userName}  userage={age} />

        </>
    )
}
export default Parent