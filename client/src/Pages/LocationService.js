import React, { useState, useEffect } from "react";
import axios from "axios";
import * as ENV from "../config";

const LocationService = () => {
  const [ip, setIp] = useState(null);
  const [geoData, setGeoData] = useState(null);

  // Fetch the IP address dynamically
  const fetchIpAddress = async () => {
    try {
      const response = await axios.get("https://api.ipify.org?format=json");

      setIp(response.data.ip);
    } catch (error) {
      console.error("Error fetching IP address:", error.message);
    }
  };

  // Fetch geolocation data based on the IP
  const getGeoLocationData = async () => {
    if (!ip) return;

    try {
      const response = await axios.get(
        `https://geo.ipify.org/api/v2/country?apiKey=${ENV.GEO_API_KEY}&ipAddress=${ip}`,
      );

      setGeoData(response.data);
      console.log("GeoLocation Data:", response.data);
    } catch (error) {
      console.error("Error fetching geolocation data:", error.message);
    }
  };

  // Fetch IP address when component loads
  useEffect(() => {
    fetchIpAddress();
  }, []);

  // Fetch location when IP is updated
  useEffect(() => {
    if (ip) {
      getGeoLocationData();
    }
  }, [ip]);

  return (
    <div className="location">
      <h2>Location Services</h2>

      {ip ? <p>IP Address: {ip}</p> : <p>Loading IP address...</p>}

      {geoData ? (
        <div>
          Country: {geoData.location.country}
          <br />
          Region: {geoData.location.region}
        </div>
      ) : (
        <p>Loading Geolocation Data...</p>
      )}
    </div>
  );
};

export default LocationService;
