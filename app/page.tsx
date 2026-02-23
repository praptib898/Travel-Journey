import Journal from "../components/imagecard";

export default function Home() {
  return (

    <div>
      <div className="header">
        <img src="globe.png"></img>
        <h1>my travel journal.</h1>
      </div >

      <div className="inside">
      <Journal/>
      </div>

      <div className="footer">
        Coded with
        <img src="heart.png"></img>
        by Emanuele Del Monte.
      </div>
    </div>
  );
} 