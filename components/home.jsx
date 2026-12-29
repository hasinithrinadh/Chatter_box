function Home(props) {
  return (
    <div>
      <h1>✦</h1>
      <h1>{props.appName}</h1>
      <p>{props.tagline}</p>
      <button>Get Started</button>
    </div>
  );
}

export default Home;