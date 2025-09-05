import './Article.css';

const centerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
}

function Article(props) {
    return (
        <div className="container">
            <div style={centerStyle}>
                <img className="thumbnail" src={props.imgscr} alt="Thumbnail" />
            </div>
            <div style={centerStyle} className="title">
                <h3>{props.title}</h3>
            </div>
            <div style={centerStyle} className="description-container">
                <p className="description">{props.description}</p>
            </div>
            <div style={centerStyle} className="author-container">
                <p>
                    <b>
                        {props.rating}{" "}
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Five-pointed_star.svg/1200px-Five-pointed_star.svg.png"
                            alt="star"
                            className="star"
                        />{" "}
                        {props.author}
                    </b>
                </p>
            </div>
        </div>
    )
}

export default Article;
