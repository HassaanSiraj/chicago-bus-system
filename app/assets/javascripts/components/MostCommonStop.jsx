const MostCommonStop = ({ most_common_stop }) => {
  const containerStyle = {
    backgroundColor: '#ecf0f1',
    padding: '40px 20px',
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    minHeight: 'calc(100vh - 70px)'
  };

  const mainContainerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '50px'
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '15px'
  };

  const subtitleStyle = {
    fontSize: '18px',
    color: '#7f8c8d'
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '50px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    maxWidth: '600px',
    margin: '0 auto',
    textAlign: 'center'
  };

  const iconStyle = {
    fontSize: '80px',
    marginBottom: '30px'
  };

  const dataGridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginTop: '40px'
  };

  const dataBlockStyle = {
    padding: '25px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px'
  };

  const labelStyle = {
    fontSize: '12px',
    color: '#7f8c8d',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '12px'
  };

  const valueStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#3498db',
    wordBreak: 'break-word'
  };

  const descriptionStyle = {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#e8f4f8',
    borderRadius: '12px',
    color: '#2c3e50',
    fontSize: '14px',
    lineHeight: '1.8',
    borderLeft: '4px solid #3498db'
  };

  return (
    <div style={containerStyle}>
        <div style={mainContainerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>📍 Most Common Bus Stop</h1>
            <p style={subtitleStyle}>The intersection with the highest number of bus routes</p>
          </div>

          <div style={cardStyle}>
            <div style={iconStyle}>📍</div>

            <div style={dataGridStyle}>
              <div style={dataBlockStyle}>
                <div style={labelStyle}>On Street</div>
                <div style={valueStyle}>{(most_common_stop && most_common_stop.on_street) || 'Loading...'}</div>
              </div>
              <div style={dataBlockStyle}>
                <div style={labelStyle}>Cross Street</div>
                <div style={valueStyle}>{(most_common_stop && most_common_stop.cross_street) || 'Loading...'}</div>
              </div>
            </div>

            <div style={descriptionStyle}>
              This bus stop intersection is one of the busiest in Chicago, serving multiple bus routes and carrying a significant volume of passengers throughout the day.
            </div>

            <div style={{ marginTop: '40px' }}>
              <a href="/statistics" style={{
                display: 'inline-block',
                padding: '14px 40px',
                backgroundColor: '#3498db',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                transition: 'background-color 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#2980b9'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#3498db'}>
                View Full Statistics
              </a>
            </div>
          </div>
        </div>
      </div>
  );
};

