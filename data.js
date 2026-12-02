// Everything Stampbook shows comes from this file.
//
// countries: ISO 3166-1 alpha-2 codes of every country you have visited (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).
// trips:     listed in this order in the side panel. Each stop after the first says how you got there:
//            by: 'flight' | 'train' | 'car' | 'bus' | 'ferry'
//            date and color are optional. via: [[lng, lat], ...] bends a non-road leg through extra points (e.g. along a river).

const STAMPBOOK = {
  countries: ['AT', 'CH', 'CZ', 'DE', 'ES', 'FR', 'HR', 'KH', 'LA', 'LU', 'ME', 'NL', 'PT', 'RS', 'SG', 'SI', 'TH', 'TN', 'VN'],

  trips: [
    {
      name: 'Belgrade & Montenegro',
      date: 'November–December 2026',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Belgrade', lat: 44.79, lng: 20.45, by: 'flight' },
        { name: 'Podgorica', lat: 42.44, lng: 19.26, by: 'flight' },
        { name: 'Tivat', lat: 42.43, lng: 18.7, by: 'car' },
        { name: 'Podgorica', lat: 42.44, lng: 19.26, by: 'car' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
    {
      name: 'Dubrovnik & Bay of Kotor',
      date: 'October–November 2026',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Dubrovnik', lat: 42.65, lng: 18.09, by: 'flight' },
        { name: 'Kotor', lat: 42.42, lng: 18.77, by: 'bus' },
        { name: 'Villa Diva, Klinci', lat: 42.4215, lng: 18.5673, by: 'car' }, // ponytail: village centre, exact villa pin unknown
        { name: 'Kotor', lat: 42.42, lng: 18.77, by: 'car' },
        { name: 'Dubrovnik', lat: 42.65, lng: 18.09, by: 'bus' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
    {
      name: 'Thailand',
      date: 'December 2025',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Bangkok', lat: 13.76, lng: 100.5, by: 'flight' },
        { name: 'Pattaya', lat: 12.92, lng: 100.88, by: 'bus' },
        { name: 'Bangkok', lat: 13.76, lng: 100.5, by: 'bus' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
    {
      name: 'Mallorca',
      date: 'November 2025',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Palma Airport', lat: 39.5469, lng: 2.7281, by: 'flight' },
        { name: 'Peguera', lat: 39.54, lng: 2.45, by: 'car' },
        { name: 'Palma Airport', lat: 39.5469, lng: 2.7281, by: 'car' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
    {
      name: 'Road trip to Šolta',
      date: '2018',
      stops: [
        { name: 'Darmstadt', lat: 49.8728, lng: 8.6512 },
        { name: 'Split', lat: 43.5039, lng: 16.4425, by: 'car' },
        { name: 'Rogač', lat: 43.3945, lng: 16.2987, by: 'ferry' },
        { name: 'Stomorska', lat: 43.3708, lng: 16.3532, by: 'car' },
        { name: 'Rogač', lat: 43.3945, lng: 16.2987, by: 'car' },
        { name: 'Split', lat: 43.5039, lng: 16.4425, by: 'ferry' },
        { name: 'Darmstadt', lat: 49.8728, lng: 8.6512, by: 'car' },
      ],
    },
    {
      // Imported from the Google My Maps map "Reiseroute Asien".
      name: 'Thailand, Laos & Cambodia',
      date: 'August 2016',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Bangkok Airport', lat: 13.6935, lng: 100.7509, by: 'flight' },
        { name: 'Bangkok', lat: 13.7547, lng: 100.4978, by: 'car' },
        { name: 'Bangkok Airport', lat: 13.6935, lng: 100.7509, by: 'car' },
        { name: 'Chiang Mai Airport', lat: 18.7679, lng: 98.9673, by: 'flight' },
        { name: 'Chiang Mai', lat: 18.7929, lng: 98.9805, by: 'car' },
        { name: 'Chiang Rai', lat: 19.9046, lng: 99.83, by: 'bus' },
        { name: 'Huay Xai', lat: 20.2849, lng: 100.4069, by: 'bus' },
        { name: 'Pak Beng', lat: 19.8928, lng: 101.1298, by: 'ferry', via: [[100.414, 20.256], [100.449, 20.236], [100.453, 20.201], [100.479, 20.188], [100.519, 20.143], [100.557, 20.178], [100.585, 20.162], [100.592, 20.103], [100.584, 20.028], [100.581, 19.937], [100.582, 19.880], [100.591, 19.869], [100.576, 19.844], [100.580, 19.825], [100.606, 19.809], [100.650, 19.820], [100.679, 19.817], [100.741, 19.864], [100.806, 19.907], [100.845, 19.882], [100.874, 19.889], [100.938, 19.878], [100.971, 19.860], [100.988, 19.858], [100.995, 19.840], [101.013, 19.838], [101.019, 19.850], [101.034, 19.849], [101.038, 19.839], [101.060, 19.841], [101.085, 19.862], [101.115, 19.886]] },
        { name: 'Luang Prabang', lat: 19.8891, lng: 102.1322, by: 'ferry', via: [[101.165, 19.856], [101.255, 19.817], [101.304, 19.834], [101.357, 19.820], [101.475, 19.833], [101.499, 19.826], [101.534, 19.835], [101.569, 19.829], [101.618, 19.836], [101.624, 19.857], [101.602, 19.860], [101.613, 19.874], [101.661, 19.882], [101.724, 19.937], [101.787, 19.933], [101.817, 19.949], [101.845, 19.949], [101.917, 19.985], [101.944, 20.026], [101.990, 20.055], [102.060, 20.049], [102.085, 20.073], [102.140, 20.089], [102.181, 20.074], [102.211, 20.049], [102.229, 20.004], [102.242, 19.988], [102.237, 19.958], [102.211, 19.937], [102.173, 19.926], [102.147, 19.908]] },
        { name: 'Vang Vieng', lat: 18.9422, lng: 102.4456, by: 'bus' },
        { name: 'Vientiane', lat: 17.9639, lng: 102.6057, by: 'bus' },
        { name: 'Don Det', lat: 13.9844, lng: 105.9144, by: 'bus' },
        { name: 'Phnom Penh', lat: 11.5688, lng: 104.9261, by: 'bus' },
        { name: 'Phnom Penh Airport', lat: 11.551, lng: 104.8421, by: 'car' },
        { name: 'Siem Reap Airport', lat: 13.4087, lng: 103.8146, by: 'flight' },
        { name: 'Siem Reap', lat: 13.3563, lng: 103.8525, by: 'car' },
        { name: 'Koh Chang', lat: 12.0646, lng: 102.2861, by: 'bus' },
        { name: 'Pattaya', lat: 12.9297, lng: 100.8797, by: 'bus' },
        { name: 'Bangkok Airport', lat: 13.6935, lng: 100.7509, by: 'bus' },
        { name: 'Krabi', lat: 8.0657, lng: 98.9168, by: 'flight' },
        { name: 'Koh Samui', lat: 9.5402, lng: 100.0711, by: 'bus' },
        { name: 'Koh Phangan', lat: 9.7001, lng: 100.0222, by: 'ferry' },
        { name: 'Nakhon Si Thammarat Airport', lat: 8.54, lng: 99.94, by: 'bus' },
        { name: 'Bangkok Airport', lat: 13.6935, lng: 100.7509, by: 'flight' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
    {
      name: 'Madeira',
      date: '2015',
      stops: [
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726 },
        { name: 'Madeira Airport', lat: 32.6928, lng: -16.7751, by: 'flight' },
        { name: 'Funchal', lat: 32.6582, lng: -16.8999, by: 'car' },
        { name: 'Madeira Airport', lat: 32.6928, lng: -16.7751, by: 'car' },
        { name: 'Frankfurt Airport', lat: 50.0515, lng: 8.5726, by: 'flight' },
      ],
    },
  ],
};
