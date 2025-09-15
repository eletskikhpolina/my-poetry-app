import { useState } from 'react';
import './index.css'; 

function App() {
  const [poem, setPoem] = useState(null);
  const [term, setTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const getNextPoem = async () => {
    const response = await fetch('http://localhost:3001/api/poem');
    const data = await response.json();
    setPoem(data);
    setSearchResults([]);
    setTerm('');
  };

  const searchPoems = async () => {
    if (!term.trim()) return;
    const response = await fetch(`http://localhost:3001/api/search?term=${term}`);
    const data = await response.json();
    setSearchResults(data);
    setPoem(null);
  };

  const clearSearch = () => {
    setSearchResults([]);
    setTerm('');
  };

  const highlightTerm = (text) => {
    if (!term.trim()) return text;
    const regex = new RegExp(`(${term})`, 'gi'); 
    return text.split(regex).map((part, index) => 
      part.toLowerCase() === term.toLowerCase() 
        ? <span key={index} className="highlight">{part}</span> 
        : part
    );
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <button onClick={getNextPoem}>Показать следующее стихотворение</button>

      <div style={{ marginTop: '20px' }}>
        <input
          style={{ height: '40px', width: '170px' }}
          type="text"
          placeholder="Введите слово для поиска"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <button onClick={searchPoems}>Найти</button>
        {searchResults.length > 0 && (
          <button onClick={clearSearch} style={{ backgroundColor: '#888' }}>Очистить</button>
        )}
      </div>

      {poem && (
        <div style={{ marginTop: '20px' }} className="poem-result">
          <h2>{poem.author}</h2>
          <pre>{highlightTerm(poem.lines)}</pre> {}
        </div>
      )}

      {searchResults.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h2>Результаты поиска:</h2>
          {searchResults.map((item, index) => (
            <div key={index} className="poem-result">
              <h3>{item.author}</h3>
              <pre>{highlightTerm(item.lines)}</pre> {}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
