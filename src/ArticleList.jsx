import Article from "./Article";
import FArt from "./FArt";

const renderArticle = (article, index) => {
    return (
        <Article
            key={index}
            imgscr={article.imgscr}
            title={article.title}
            description={article.description}
            rating={article.rating}
            author={article.author}
        />
    )
}

const ArticleList = () => {
    return (
        <div className="articles">
            {FArt.map(renderArticle)}
        </div>
    )
}

export default ArticleList;
