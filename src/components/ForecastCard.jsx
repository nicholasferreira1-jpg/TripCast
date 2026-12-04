function ForecastCard({ date, maxTemp, minTemp }) {
  const day = new Date(`${date}T00:00`).toLocaleDateString('en-US', { weekday: 'short' });

    return (
        <div className="forecast-card">
            <p className="forecast-day">{day}</p>
            <p className="forecast-temps">{Math.round(maxTemp)}° / {Math.round(minTemp)}°</p>
        </div>
    )
};

export default ForecastCard;