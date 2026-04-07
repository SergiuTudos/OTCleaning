function CallButton({ className = '', children = 'Sună acum' }) {
  return (
    <a className={`call-button ${className}`.trim()} href="tel:079020234">
      {children}
    </a>
  )
}

export default CallButton
