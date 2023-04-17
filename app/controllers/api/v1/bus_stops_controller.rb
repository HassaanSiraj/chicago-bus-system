module Api
  module V1
    class BusStopsController < Api::V1::ApplicationController
      def longest_route
        render json: BusStop.longest_route
      end

      def most_common_stop
        render json: BusStop.most_common_stop
      end

      def statistics
        stats = {
          total_stops: BusStop.count,
          total_routes: BusStop.pluck('UNNEST(routes)').uniq.length,
          average_boardings: BusStop.average(:boardings).to_f.round(2),
          average_alightings: BusStop.average(:alightings).to_f.round(2)
        }
        render json: stats
      end
    end
  end
end

