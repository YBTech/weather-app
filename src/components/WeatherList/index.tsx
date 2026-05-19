import "./index.css";
import WeatherCard from "../WeatherCard";
import { weatherData } from "../../data/weatherData";

const WeatherList = () => {
  const handleSearch = () => {};
  const handleClearSearch = () => {};
  const handleUnitChange = () => {};
  const handleSwitchToFavorites = () => {};
  const handleAddToFavorites = () => {};
  const handleRemoveFromFavorites = () => {};

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <p className="dashboard-subtitle">
        Search for Current Temperature in cities like: New York, London, Paris
        etc.
      </p>

      <div className="search-section">
        <div className="search-row">
          <input type="text" placeholder="Search City" data-testid="search-input" />
          <button className="btn-primary" data-testid="clear-search-button">
            Clear search
          </button>
        </div>

        <div className="temperature-section">
          <table>
            <thead>
              <tr>
                <th>City</th>
                <th>Temperature</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <WeatherCard
                key={0}
                weather={weatherData[0]}
                unit={"C"}
                onAddFavorite={handleAddToFavorites}
                onRemoveFavorite={handleRemoveFromFavorites}
                isFavorite={false}
              />
            </tbody>
          </table>
          <button className="btn-primary" data-testid="unit-change-button">
            Switch to {"Celsius"}
          </button>
        </div>
      </div>

      <div data-testid="search-results"></div>

      <div className="favorites-section" data-testid="favorites">
        <h2 className="section-title">Favorite Cities</h2>
        <table>
          <thead>
            <tr>
              <th>City</th>
              <th>Temperature</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
    </div>
  );
};

export default WeatherList;
