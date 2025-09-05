import './App.css';
import Article from 'Article.jsx';
import ArticleList from 'ArticleList.jsx';
import Banner from 'Banner.jsx';
import Button from 'Button.jsx';
import Footer from 'Footer.jsx';
import Heading from 'Heading.jsx';
import Navbar from 'Navbar.jsx';
import TutorialList from 'TutorialList.jsx';


function App() {
  return (
    <div className="App">
      <Heading/>
      <Navbar/>
      <Article/>
      <ArticleList/>
      <Banner/>
      <Button/>
      <TutorialList/>
      <Footer/>
    </div>
  );
}

export default App;