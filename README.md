# 🚌 Chicago Bus System Analytics Platform

A modern, full-stack Rails application that fetches and analyzes Chicago Transit Authority bus ridership data. Features an interactive React frontend with beautiful dashboards, comprehensive statistics, and real-time data visualization.

## ✨ Features

- 📊 **Interactive Dashboards** - Visualize bus ridership data with modern, responsive UI
- 🛣️ **Route Analytics** - Discover the longest bus routes and their coverage
- 📍 **Stop Statistics** - Find the busiest intersections and most common transfer points
- 📈 **Comprehensive Analytics** - View average boardings/alightings and route statistics
- 🎨 **Modern UI** - Beautiful React components with smooth animations and hover effects
- 🔄 **RESTful APIs** - JSON endpoints for external integrations
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## 🏗️ Tech Stack

- **Backend**: Rails 7.1.3 with Ruby 3.2.0
- **Database**: PostgreSQL 14
- **Frontend**: React with Babel transpilation
- **API**: Faraday for external data fetching
- **Styling**: Modern CSS with Flexbox and CSS Grid
- **Testing**: RSpec with FactoryBot

## 📋 Prerequisites

- Ruby version 3.2.0
- Rails version 7.1.3
- PostgreSQL 14+ (required for non-Docker setup)
- Node.js (for asset compilation)

## 🚀 Quick Start

### Without Docker

1. **Clone and navigate to the repository:**
   ```bash
   cd Chicago-Bus-System
   ```

2. **Install dependencies:**
   ```bash
   bundle install
   ```

3. **Create and migrate the database:**
   ```bash
   rails db:create
   rails db:migrate
   ```

4. **Load data from Chicago CTA API:**
   ```bash
   rails db:fetch_data
   ```
   This command fetches real bus ridership data and populates your database.

5. **Start the Rails server:**
   ```bash
   rails s
   ```
   The application will be available at [http://localhost:3000/](http://localhost:3000/)

### With Docker

1. **Build and run with Docker Compose:**
   ```bash
   cd Chicago-Bus-System
   docker-compose up --build
   ```
   The application will be available at [http://localhost:3000/](http://localhost:3000/)

## 📍 Available Routes

- **`/`** - Home page with quick analytics overview
- **`/dashboard`** - Comprehensive dashboard with summary statistics
- **`/statistics`** - Detailed statistics page with metrics tables
- **`/most-common-stop`** - Dedicated page for busiest intersections
- **`/api/v1/bus_stops/longest_route`** - API endpoint for longest route
- **`/api/v1/bus_stops/most_common_stop`** - API endpoint for busiest stop
- **`/api/v1/bus_stops/statistics`** - API endpoint for comprehensive stats

## 📊 Data Source

This application fetches data from the **Chicago City Data Portal**:
- **Endpoint**: `https://data.cityofchicago.org/resource/mq3i-nnqe.json`
- **Dataset**: CTA Ridership - Avg. Weekday/Saturday/Sunday by Route

## 🗂️ Project Structure

```
Chicago-Bus-System/
├── app/
│   ├── assets/          # Stylesheets and images
│   ├── controllers/     # Rails controllers + API namespace
│   ├── models/          # ActiveRecord models (BusStop)
│   ├── services/        # Business logic (BusStopFetcher)
│   ├── views/           # ERB templates with React components
│   └── javascript/      # React components
├── config/              # Rails configuration
├── db/                  # Database migrations and seeds
├── lib/tasks/           # Rake tasks (fetch_data)
└── spec/                # RSpec tests

```

## 🔧 Key Components

### Models
- **BusStop** - Stores bus stop data with routes, boardings, alightings

### Services
- **BusStopFetcher** - Fetches data from Chicago CTA API

### React Components
- **Navigation** - Sticky header navigation
- **Home** - Welcome page with quick cards
- **Dashboard** - Overview with summary statistics
- **Statistics** - Detailed analytics page
- **MostCommonStop** - Dedicated stop details page

### API Endpoints
- RESTful v1 API for data retrieval in JSON format

## 📊 Database Schema

**bus_stops** table includes:
- `stop_id` - Unique stop identifier
- `on_street` - Primary street name
- `cross_street` - Cross street name
- `routes` - Array of route numbers (PostgreSQL array type)
- `boardings` - Average daily boardings
- `alightings` - Average daily alightings
- `month_beginning` - Data collection month
- `daytype` - Weekday/Saturday/Sunday indicator
- `location` - JSONB geographic coordinates

## 🧪 Testing

Run the test suite:
```bash
bundle exec rspec
```

## 🔐 Environment Variables

Create a `.env` file if needed for sensitive credentials. Currently, the app works without environment variables for local development.

## 📈 Analytics Capabilities

- **Longest Route**: Identifies the bus route serving the most stops
- **Most Common Stop**: Finds the intersection with the most bus routes
- **Ridership Metrics**: Average boardings and alightings per stop
- **Route Statistics**: Comprehensive route coverage analysis

## 🚧 Future Enhancements

- [ ] Real-time ridership tracking
- [ ] Advanced filtering and search
- [ ] Interactive maps with stop locations
- [ ] Historical trend analysis
- [ ] Export data to CSV/Excel
- [ ] Admin panel for data management

## 📝 License

This project is open source. Feel free to use and modify as needed.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Enjoy exploring Chicago's bus system!** 🚌🌆
