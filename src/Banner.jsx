import './Banner.css';
import main from './Images/Banner.jpg';

function Banner() {
    return (
        <div className='banner'>
            <div className='cen'>
                <img className='img' src={main} alt="Banner" />
            </div>
        </div>
    );
}

export default Banner;
