const Statistics = ({ total_stops, longest_route, most_common_stop, total_routes, average_boardings, average_alightings }) => {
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

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '25px',
    marginBottom: '40px'
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: '2px solid transparent',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  };

  const cardTitleStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '15px'
  };

  const cardValueStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '10px'
  };

  const cardSubtextStyle = {
    fontSize: '13px',
    color: '#95a5a6'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  };

  const tableHeaderStyle = {
    backgroundColor: '#2c3e50',
    color: '#fff',
    padding: '20px',
    textAlign: 'left',
    fontWeight: '600',
    borderBottom: '2px solid #34495e'
  };

  const tableRowStyle = {
    padding: '20px',
    borderBottom: '1px solid #ecf0f1'
  };

  const tableLabelStyle = {
    color: '#7f8c8d',
    fontWeight: '500',
    fontSize: '14px',
    width: '50%',
    paddingRight: '20px'
  };

  const tableValueStyle = {
    color: '#2c3e50',
    fontWeight: '700',
    fontSize: '16px',
    width: '50%'
  };

  const cards = [
    {
      title: 'Total Bus Stops',
      value: total_stops || 0,
      icon: '🚌',
      color: '#3498db'
    },
    {
      title: 'Total Routes',
      value: total_routes || 0,
      icon: '🛣️',
      color: '#27ae60'
    },
    {
      title: 'Avg Boardings',
      value: (average_boardings || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }),
      icon: '⬆️',
      color: '#e74c3c'
    },
    {
      title: 'Avg Alightings',
      value: (average_alightings || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }),
      icon: '⬇️',
      color: '#f39c12'
    }
  ];

  return (
    <div style={containerStyle}>
        <div style={mainContainerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>📈 Statistics</h1>
          </div>

          {/* Key Metrics Grid */}
          <div style={gridStyle}>
            {cards.map((card, index) => (
              <div 
                key={index}
                style={{
                  ...cardStyle,
                  borderColor: card.color
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>{card.icon}</div>
                <div style={cardTitleStyle}>{card.title}</div>
                <div style={{...cardValueStyle, color: card.color}}>{card.value}</div>
                <div style={cardSubtextStyle}>
                  {card.title === 'Avg Boardings' && 'passengers per stop'}
                  {card.title === 'Avg Alightings' && 'passengers per stop'}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Data Table */}
          <div style={{ marginTop: '50px' }}>
            <h2 style={{...titleStyle, fontSize: '28px', marginBottom: '25px'}}>📊 Detailed Information</h2>
            <table style={tableStyle}>
              <tbody>
                <tr style={{ display: 'flex', backgroundColor: '#2c3e50', color: '#fff' }}>
                  <td style={{...tableHeaderStyle, borderBottom: 'none', flex: 1}}>Metric</td>
                  <td style={{...tableHeaderStyle, borderBottom: 'none', flex: 1}}>Value</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Total Bus Stops</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{total_stops || 0}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Total Routes</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{total_routes || 0}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Longest Route ID</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{longest_route[0] || 'N/A'}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Longest Route Stops</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{longest_route[1] || 0}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Most Common Stop (On Street)</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{(most_common_stop && most_common_stop.on_street) || 'N/A'}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Most Common Stop (Cross Street)</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{(most_common_stop && most_common_stop.cross_street) || 'N/A'}</td>
                </tr>
                <tr style={{ display: 'flex', borderBottom: '1px solid #ecf0f1' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Average Boardings per Stop</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{(average_boardings || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}</td>
                </tr>
                <tr style={{ display: 'flex' }}>
                  <td style={{...tableLabelStyle, padding: '20px'}}>Average Alightings per Stop</td>
                  <td style={{...tableValueStyle, padding: '20px'}}>{(average_alightings || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
};

