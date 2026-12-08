import './App.css';
import Header from '../src/Components/Header';
import Location from '../src/Components/Location';
import Map from '../src/Components/Map';

import React, { useState, useEffect, useCallback } from 'react';

function App() {
  const [fetchedData, setFetchedData] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState('8.8.8.8');

  const writeInfo = (e) => {
    setQuery(e.target.value);
  };

  const sendAddress = useCallback(async () => {
    try {
      const response = await fetch(
        `https://ipwho.is/${encodeURIComponent(query.trim())}`
      );
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || `Error ${response.status}`);
      }

      setFetchedData({
        ip: data.ip,
        isp: data.connection?.isp,
        location: {
          country: data.country_code,
          region: data.region,
          city: data.city,
          postalCode: data.postal,
          lat: data.latitude,
          lng: data.longitude,
          timezone: data.timezone?.utc,
        },
      });

      const input = document.querySelector('.ip-search');
      if (input) input.value = '';
    } catch (error) {
      console.error(error);
      alert('No se pudo buscar esa IP: ' + error.message);
    }
  }, [query]);

  useEffect(() => {
    sendAddress();
    setLoaded(true);
  }, [sendAddress]);

  return (
    <div className="App">
      <header className="App-header">
        <Header writeInfo={writeInfo} setQuery={setQuery} sendAddress={sendAddress} />
      </header>

      <main className="App-main">
        <Location fetchedData={fetchedData} loaded={loaded} />
      </main>

      <footer className="App-footer">
        <Map fetchedData={fetchedData} loaded={loaded} />
      </footer>
    </div>
  );
}

export default App;
