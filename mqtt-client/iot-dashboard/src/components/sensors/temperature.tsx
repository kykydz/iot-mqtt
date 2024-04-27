import React from 'react';
import { formatISODate } from '../../utils/date-formatter';

interface TemperatureSensorProps {
  temperatureData?: {
    value?: number;
    timeStamp?: string;
  };
}

const TemperatureSensor: React.FC<TemperatureSensorProps> = ({ temperatureData }) => {
  let temperature = 'Waiting for sensor data...';
  let timestamp = 'Waiting for sensor data...';

  if (temperatureData && typeof temperatureData.value === 'number') {
    temperature = temperatureData.value.toString();
    timestamp = temperatureData.timeStamp ? formatISODate(temperatureData.timeStamp) : 'Timestamp not available';
  }

  return (
    <div className="card mb-3">
      <div className="card-header text-white temperature-sensor-header-card">
        Temperature Sensor
      </div>
      <div className="card-body">
        <h5 className="card-title">{temperature}</h5>
        <p className="card-text">Current temperature reading.</p>
        <span className="card-date">{timestamp}</span>
      </div>
    </div>
  );
};

export default TemperatureSensor;
