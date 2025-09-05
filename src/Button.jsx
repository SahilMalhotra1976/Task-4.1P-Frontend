import './Button.css';

function Button(props) {
    function myfunc() {
        alert('Hello user!!');
    }

    return (
        <div className="btn-container">
            <button className="btn" onClick={myfunc}>
                {props.name}
            </button>
        </div>
    );
}

export default Button;
