const Button =({buttonText , bgColor ,textColor , onClick }) =>{
    return (
        <>
         <button
         
         onClick={onClick}
         style={{backgroundColor : bgColor , color : textColor ,   }}  > {buttonText} </button>
        
        </>
    )
}
export default Button ;