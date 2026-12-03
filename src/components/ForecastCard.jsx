function ForecastCard({ date, high, low }) {
    const day = new Date(`${date}T00:00`.toLocalDateString('en-US', { weekday: 'short' }));

    return (
        <div className="forecast-card">
            <p className="forecast-day">{day}</p>
            <p className="forecast-temps">{Math.round(high)}° / {Math.round(low)}°</p>
        </div>
    )
};

export default ForecastCard;