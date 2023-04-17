const Home = ({ longest_route, most_common_stop }) => {
  const containerStyle = {
    backgroundColor: '#ecf0f1',
    padding: '40px 20px',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    minHeight: 'calc(100vh - 70px)'
  };

  const mainContainerStyle = {
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '60px'
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '15px'
  };

  const subtitleStyle = {
    fontSize: '18px',
    color: '#7f8c8d',
    marginBottom: '30px'
  };

  const cardsContainerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '30px',
    marginBottom: '40px'
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer',
    border: '2px solid transparent'
  };

  const cardHoverStyle = {
    ...cardStyle,
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
    border: '2px solid #3498db'
  };

  const cardTitleStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };

  const cardDataStyle = {
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px'
  };

  const labelStyle = {
    fontSize: '12px',
    color: '#7f8c8d',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '8px'
  };

  const valueStyle = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#3498db'
  };

  const descriptionStyle = {
    fontSize: '14px',
    color: '#7f8c8d',
    lineHeight: '1.6',
    marginTop: '15px'
  };

  return (
    <div style={containerStyle}>
        <div style={mainContainerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>Welcome to Chicago Bus System</h1>
            <p style={subtitleStyle}>Explore ridership data and bus route analytics</p>
          </div>

          <div style={cardsContainerStyle}>
            {/* Longest Route Card */}
            <div 
              style={cardStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
            >
              <h2 style={cardTitleStyle}>
                <span style={{ fontSize: '24px' }}>🛣️</span>
                Longest Route
              </h2>
              <div style={cardDataStyle}>
                <div style={labelStyle}>Route ID</div>
                <div style={valueStyle}>{longest_route[0] || 'N/A'}</div>
              </div>
              <div style={cardDataStyle}>
                <div style={labelStyle}>Number of Stops</div>
                <div style={valueStyle}>{longest_route[1] || 0}</div>
              </div>
              <p style={descriptionStyle}>
                This is the bus route with the most stops across Chicago.
              </p>
            </div>

            {/* Most Common Stop Card */}
            <div 
              style={cardStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
            >
              <h2 style={cardTitleStyle}>
                <span style={{ fontSize: '24px' }}>📍</span>
                Most Common Stop
              </h2>
              <div style={cardDataStyle}>
                <div style={labelStyle}>On Street</div>
                <div style={valueStyle}>{(most_common_stop && most_common_stop.on_street) || 'N/A'}</div>
              </div>
              <div style={cardDataStyle}>
                <div style={labelStyle}>Cross Street</div>
                <div style={valueStyle}>{(most_common_stop && most_common_stop.cross_street) || 'N/A'}</div>
              </div>
              <p style={descriptionStyle}>
                This intersection has the most bus routes running through it.
              </p>
            </div>

            {/* Quick Links Card */}
            <div 
              style={cardStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
            >
              <h2 style={cardTitleStyle}>
                <span style={{ fontSize: '24px' }}>📊</span>
                Explore More
              </h2>
              <p style={descriptionStyle}>
                Check out detailed statistics and analytics on the Statistics page.
              </p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <a href="/dashboard" style={{
                  flex: 1,
                  padding: '12px 20px',
                  backgroundColor: '#3498db',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontWeight: '600',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}>
                  Dashboard
                </a>
                <a href="/statistics" style={{
                  flex: 1,
                  padding: '12px 20px',
                  backgroundColor: '#27ae60',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  textAlign: 'center',
                  fontWeight: '600',
                  transition: 'background-color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#229954'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#27ae60'}>
                  Statistics
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

