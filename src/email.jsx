import './email.css';

function Email() {
    function handleSubscribe(e) {
        e.preventDefault();
        alert('Subscription added');
    }

    return (
        <div className="email">
            <form className="plack" onSubmit={handleSubscribe}>
                <h3>Subscribe to our newsletter</h3>
                <input 
                    type="email" 
                    placeholder="Your Email" 
                    required 
                />
                <button type="submit">Subscribe</button>
            </form>
        </div>
    );
}

export default Email;
