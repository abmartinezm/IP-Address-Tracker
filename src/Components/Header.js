import React from 'react'
import IconSend from '../images/icon-arrow.svg'
import "../header-styles.css"

function Header({ writeInfo, sendAddress }) {
  const handleSubmit = (e) => {
    e.preventDefault() // evita que la página se recargue
    sendAddress()
  }

  return (
    <div className="header-container">
      <div className="header-title">
        <h1 className="ip-tracker">
          IP Address Tracker
        </h1>
      </div>

      <div className="ip-input">
        <form className="ip-div" onSubmit={handleSubmit}>
          <input
            className="ip-search"
            type="text"
            onChange={writeInfo}
            placeholder="Search for any IP address"
          />
          <button className="send-ip" type="submit">
            <img className="arrow-icon" src={IconSend} alt="Search" />
          </button>
        </form>
      </div>
    </div>
  )
}

export default Header