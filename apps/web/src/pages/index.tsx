import React from 'react';

export default function Home() {
  return React.createElement('main', { style: { padding: 24, fontFamily: 'system-ui' } },
    React.createElement('h1', null, 'Recruit OS'),
    React.createElement('p', null, 'Minimal UI is live.'),
    React.createElement('p', null, 'API health → ', React.createElement('a', { href: 'http://localhost:4000/health' }, '/health'))
  );
}
