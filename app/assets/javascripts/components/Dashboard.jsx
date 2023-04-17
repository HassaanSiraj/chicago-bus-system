const Dashboard = ({ longest_route, most_common_stop, total_stops, total_routes }) => {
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
    marginBottom: '40px'
  };

  const titleStyle = {
    fontSize: '42px',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '10px'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  };

  const statCardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    borderLeft: '5px solid #3498db'
  };

  const statLabelStyle = {
    fontSize: '12px',
    color: '#7f8c8d',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '8px'
  };

  const statValueStyle = {
    fontSize: '36px',
    fontWeight: '700',
    color: '#2c3e50'
  };

  const detailsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '25px'
  };

  const detailCardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  };

  const detailTitleStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '2px solid #ecf0f1'
  };

  const detailRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0',
    borderBottom: '1px solid #ecf0f1'
  };

  const detailRowLabelStyle = {
    color: '#7f8c8d',
    fontWeight: '500'
  };

  const detailRowValueStyle = {
    color: '#2c3e50',
    fontWeight: '700',
    fontSize: '16px'
  };

  return (
    <div style={containerStyle}>
        <div style={mainContainerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>📊 Dashboard</h1>
          </div>

          {/* Summary Stats */}
          <div style={statsGridStyle}>
            <div style={statCardStyle}>
              <div style={statLabelStyle}>Total Bus Stops</div>
              <div style={statValueStyle}>{total_stops || 0}</div>
            </div>
            <div style={{...statCardStyle, borderLeftColor: '#27ae60'}}>
              <div style={statLabelStyle}>Total Routes</div>
              <div style={statValueStyle}>{total_routes || 0}</div>
            </div>
            <div style={{...statCardStyle, borderLeftColor: '#e74c3c'}}>
              <div style={statLabelStyle}>Longest Route</div>
              <div style={statValueStyle}>{longest_route[1] || 0}</div>
            </div>
            <div style={{...statCardStyle, borderLeftColor: '#f39c12'}}>
              <div style={statLabelStyle}>Route ID (Longest)</div>
              <div style={statValueStyle}>{longest_route[0] || 'N/A'}</div>
            </div>
          </div>

          {/* Details */}
          <div style={detailsGridStyle}>
            {/* Longest Route */}
            <div style={detailCardStyle}>
              <h2 style={detailTitleStyle}>🛣️ Longest Route Details</h2>
              <div style={detailRowStyle}>
                <span style={detailRowLabelStyle}>Route ID</span>
                <span style={detailRowValueStyle}>{longest_route[0] || 'N/A'}</span>
              </div>
              <div style={detailRowStyle}>
                <span style={detailRowLabelStyle}>Number of Stops</span>
                <span style={detailRowValueStyle}>{longest_route[1] || 0}</span>
              </div>
            </div>

            {/* Most Common Stop */}
            <div style={detailCardStyle}>
              <h2 style={detailTitleStyle}>📍 Most Common Stop Details</h2>
              <div style={detailRowStyle}>
                <span style={detailRowLabelStyle}>On Street</span>
                <span style={detailRowValueStyle}>{(most_common_stop && most_common_stop.on_street) || 'N/A'}</span>
              </div>
              <div style={{...detailRowStyle, borderBottom: 'none'}}>
                <span style={detailRowLabelStyle}>Cross Street</span>
                <span style={detailRowValueStyle}>{(most_common_stop && most_common_stop.cross_street) || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

