import "./Account.scss"

function Account() {
  return (
    <div className="account">
      <div className="account-1">
        <div>
            <span>Home</span>
            <span>/</span>
            <span className="s1-span">My Account</span>
        </div>
        <p>Welcome! <span>Md Rimel</span></p>
      </div>
      <div className="account-2">
        <div className="account-left">
            <h3>Manage My Account</h3>
            <div className="left-1">
                <span>My Profile</span>
                <p>Address Book</p>
                <p>My Payment Options</p>
            </div>
            <h3>My Orders</h3>
            <div className="left-2">
                <p>My Returns</p>
                <p>My Cancellations</p>
            </div>
            <h3>My WishList</h3>
        </div>
        <div className="account-right">
            <h2>Edit Your Profile</h2>
            <div className="right-1">
                <div className="right-11">
                    <label>First Name</label>
                    <input type="text" placeholder="Md"/>
                </div>
                <div className="right-11">
                    <label>Last Name</label>
                    <input type="text" placeholder="Rimel"/>
                </div>
            </div>
            <div className="right-1">
                <div className="right-11">
                    <label>Email</label>
                    <input type="email" placeholder="rimel1111@gmail.com"/>
                </div>
                <div className="right-11">
                    <label>Address</label>
                    <input type="text" placeholder="Kingston, 5236, United State"/>
                </div>
            </div>
            <div className="right-2">
                <div>
                    <label>Password Changes</label>
                    <input type="password" placeholder="Current Passwod"/>
                </div>
                <input type="password" placeholder="New Passwod"/>
                <input type="password" placeholder="Confirm New Passwod"/>
            </div>
            <div className="right-3">
                <h6>Cancel</h6>
                <button>Save Changes</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Account
