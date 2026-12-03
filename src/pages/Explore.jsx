import React from 'react'
import SearchBar from '../components/SeearchBar';

function Explore() {
  return (
    <main className="main-content">
        <div className="content-header">
            <h2>Explore countries</h2>
        </div>
        <SearchBar
            value={searchText}
            onChange={setSearchText}
            placeholder="Search by country name..."
            />
    </main>
  )
};

export default Explore;