const fs = require('fs');
const path = require('path');

const venue = {
  venueId: 'arena-01-stadium',
  name: 'Metropolis Grand Stadium',
  map: { width: 8000, height: 6000 },
  sections: [
    {
      id: 'A',
      label: 'Main Bowl',
      transform: { x: 0, y: 0, scale: 1 },
      rows: []
    }
  ]
};

const NUM_SEATS = 15000;
const cx = 4000; 
const cy = 5000; 
let currentRadius = 600; 
let totalAllocated = 0;
let r = 1;
const rows = [];

while (totalAllocated < NUM_SEATS) {
  const arcLength = currentRadius * Math.PI;
  const seatsInRow = Math.floor(arcLength / 26); // Spread a bit
  
  const seatsToAssign = Math.min(seatsInRow, NUM_SEATS - totalAllocated);
  const row = { index: r, seats: [] };
  
  for (let s = 0; s < seatsToAssign; s++) {
    const startAng = Math.PI - 0.08;
    const endAng = 0.08;
    const ang = startAng - (s / Math.max(1, seatsToAssign - 1)) * (startAng - endAng);
    
    const x = cx + currentRadius * Math.cos(ang);
    const y = cy - currentRadius * Math.sin(ang);
    
    // Add jitter
    const jitterX = (Math.random() - 0.5) * 4;
    const jitterY = (Math.random() - 0.5) * 4;

    const isReserved = Math.random() < 0.15; 
    const isSold = Math.random() < 0.25;
    let status = 'available';
    if (isReserved) status = 'reserved';
    else if (isSold) status = 'sold';

    const priceTier = Math.max(30, 500 - Math.floor(currentRadius / 10));

    row.seats.push({
      id: `A-R${r}-S${s + 1}`,
      col: s + 1,
      x: Number((x + jitterX).toFixed(2)),
      y: Number((y + jitterY).toFixed(2)),
      priceTier,
      status
    });
    totalAllocated++;
  }
  
  rows.push(row);
  r++;
  currentRadius += 28; 
}

venue.sections[0].rows = rows;

fs.writeFileSync(path.join(__dirname, '../public/venue.json'), JSON.stringify(venue, null, 2));
console.log('Successfully generated 15,000 completely bounded stadium seats!');
