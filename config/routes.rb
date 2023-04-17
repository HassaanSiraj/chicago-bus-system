Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  root 'bus_stops#index'
  get 'up' => 'rails/health#show', as: :rails_health_check

  # Bus stops routes
  get 'dashboard' => 'bus_stops#dashboard'
  get 'most-common-stop' => 'bus_stops#most_common_stop'
  get 'statistics' => 'bus_stops#statistics'
  
  # API routes
  namespace :api do
    namespace :v1 do
      get 'bus_stops/longest_route' => 'bus_stops#longest_route'
      get 'bus_stops/most_common_stop' => 'bus_stops#most_common_stop'
      get 'bus_stops/statistics' => 'bus_stops#statistics'
    end
  end
end
