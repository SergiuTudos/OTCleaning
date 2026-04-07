import CallButton from './CallButton'

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a className="brand" href="#top" aria-label="OT Cleaning început pagină">
          OT Cleaning
        </a>
        <CallButton />
      </div>
    </header>
  )
}

export default Navbar
