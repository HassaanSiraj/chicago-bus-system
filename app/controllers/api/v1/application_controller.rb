module Api
  module V1
    class ApplicationController < ::ApplicationController
      # Disable CSRF for API endpoints if needed
      skip_before_action :verify_authenticity_token, if: :json_request?

      private

      def json_request?
        request.format.json?
      end
    end
  end
end

