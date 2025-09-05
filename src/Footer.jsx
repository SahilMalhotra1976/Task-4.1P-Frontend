import './footer.css';
import img from './Images/Social Media.jpg'
function Footer() {
    return (
        <div className="foot">
            <div className="foot-top">
                <div>
                    <div className="Head"><h2>Explore</h2></div>
                    <ul className="Nav">
                        <li>Home</li>
                        <li>Questions</li>
                        <li>Articles</li>
                        <li>Tutorials</li>
                    </ul>
                </div>
                <div>
                    <div className="Head"><h2>Support</h2></div>
                    <ul className="Nav">
                        <li>FAQs</li>
                        <li>Help</li>
                        <li>Contact Us</li>
                    </ul>
                </div>
                <div>
                    <div className="Head"><h2>Stay Connected</h2></div>
                    <img className="ref" src={img} alt="Social Media"/>
                </div>
            </div>
            <div className="foot-bottom">
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Conduct</a>
                <a href="/code">Code of Conduct</a>
            </div>

            <div id="DEV">
                <h1>DEV@Deakin 2025</h1>
            </div>
        </div>
    );
}
export default Footer;
