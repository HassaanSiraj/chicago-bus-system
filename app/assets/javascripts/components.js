//= require_tree ./components

// Export components for react_component helper
if (window.Components === undefined) {
  window.Components = {};
}

// Make components available globally
if (typeof Navigation !== 'undefined') window.Components.Navigation = Navigation;
if (typeof Home !== 'undefined') window.Components.Home = Home;
if (typeof Dashboard !== 'undefined') window.Components.Dashboard = Dashboard;
if (typeof Statistics !== 'undefined') window.Components.Statistics = Statistics;
if (typeof MostCommonStop !== 'undefined') window.Components.MostCommonStop = MostCommonStop;
if (typeof Ridership !== 'undefined') window.Components.Ridership = Ridership;
