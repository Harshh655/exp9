function App() {
  const apiUrl = process.env.REACT_APP_API_URL;

  // Debug: check if env is loaded
  console.log("FULL ENV:", process.env);
  console.log("API URL:", apiUrl);

  return (
    <div>
      <h1>React App</h1>
      <p>API URL: {apiUrl}</p>
    </div>
  );
}

export default App;