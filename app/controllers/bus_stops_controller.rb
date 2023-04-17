require 'faraday'
require 'json'

class BusStopsController < ApplicationController
  def index
    @longest_route = BusStop.longest_route
    @most_common_stop = BusStop.most_common_stop
  end

  def dashboard
    @longest_route = BusStop.longest_route
    @most_common_stop = BusStop.most_common_stop
    @total_stops = BusStop.count
    @total_routes = BusStop.pluck('UNNEST(routes)').uniq.length
  end

  def most_common_stop
    @most_common_stop = BusStop.most_common_stop
  end

  def statistics
    @total_stops = BusStop.count
    @longest_route = BusStop.longest_route
    @most_common_stop = BusStop.most_common_stop
    @total_routes = BusStop.pluck('UNNEST(routes)').uniq.length
    @average_boardings = BusStop.average(:boardings).to_f.round(2)
    @average_alightings = BusStop.average(:alightings).to_f.round(2)
  end
end
