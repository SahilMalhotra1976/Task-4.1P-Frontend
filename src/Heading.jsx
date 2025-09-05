

const center = {
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    height:"50px",
}

function Heading(props){
    return(
        <div style ={center} className='line'>
            <h1>{props.title}</h1>
        </div>
    )
}

export default Heading;