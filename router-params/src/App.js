import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="container">
        <h2 className="uppercase">Tv Apps</h2>

        {/* App icons */}
        <div>
          <Link to="/app/netflix">
            <img
              className="nf"
              src="https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg"
              alt="Netflix"
            />
          </Link>

          <Link to="/app/hbo">
            <img
              className="hb"
              src="https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"
              alt="HBO Max"
            />
          </Link>

          <Link to="/app/hulu">
            <img
              className="hu"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Hulu_logo_%282018%29.svg/500px-Hulu_logo_%282018%29.svg.png"
              alt="Hulu"
            />
          </Link>

          <Link to="/app/prime">
            <img
              className="pr"
              src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
              alt="Prime Video"
            />
          </Link>
        </div>

        {/* Route that loads the child component dynamically */}
        <Switch>
          <Route path="/app/:id">
            <Child />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

function Child() {
  // 🔑 useParams extracts "id" from the route
  const { id } = useParams();

  return (
    <div>
      <h3>
        You Selected:
        <span>{id}</span>
      </h3>
    </div>
  );
}
