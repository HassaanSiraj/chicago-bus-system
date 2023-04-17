const Navigation = () => {
  const navStyle = {
    backgroundColor: '#2c3e50',
    padding: '0 20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '3px solid #3498db'
  };

  const navContainerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '70px'
  };

  const logoStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#fff',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '30px',
    listStyle: 'none',
    margin: 0,
    padding: 0
  };

  const navLinkStyle = {
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    cursor: 'pointer'
  };

  const linkHoverStyle = {
    ...navLinkStyle,
    color: '#3498db'
  };

  return (
    <nav style={navStyle}>
      <div style={navContainerStyle}>
        <a href="/" style={logoStyle}>
          <span style={{ fontSize: '28px' }}>🚌</span>
          <span>Chicago Bus System</span>
        </a>
        <ul style={navLinksStyle}>
          <li>
            <a href="/" style={navLinkStyle} onMouseEnter={(e) => e.target.style.color = '#3498db'} 
               onMouseLeave={(e) => e.target.style.color = '#ecf0f1'}>
              Home
            </a>
          </li>
          <li>
            <a href="/dashboard" style={navLinkStyle} onMouseEnter={(e) => e.target.style.color = '#3498db'} 
               onMouseLeave={(e) => e.target.style.color = '#ecf0f1'}>
              Dashboard
            </a>
          </li>
          <li>
            <a href="/statistics" style={navLinkStyle} onMouseEnter={(e) => e.target.style.color = '#3498db'} 
               onMouseLeave={(e) => e.target.style.color = '#ecf0f1'}>
              Statistics
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

