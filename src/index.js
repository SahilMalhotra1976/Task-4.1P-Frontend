import ReactDOM from 'react-dom/client';
import './index.css';

import Navbar from './Navbar';
import Banner from './Banner';
import Heading from './Heading';
import Button from './Button';
import ArticleList from './ArticleList';
import TutorialList from './TutorialList';

import Footer from './Footer';
import Email from './email';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div className='Container'>
    <Navbar />
    <Banner />
    <div className='heading'>
      <Heading title="Featured Articles"/>
    </div>
    <ArticleList />
    <div className='button'>
      <Button name="See all articles" />
    </div>
    <div className='heading2'>
      <Heading title="Featured Tutorials"/>
    </div>
    <TutorialList />
    <div className='button2'>
      <Button name="See all tutorials" />
    </div>
    <div className='email'>
      <Email />
    </div>
    <Footer />
  </div>
);
