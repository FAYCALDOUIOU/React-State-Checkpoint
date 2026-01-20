import React, { Component } from "react";

export default class App extends Component {
  state = {
    Person: {
      fullName: "Faycal ",
      bio: "Frontend developer who loves React and building clean UI.",
      imgSrc: "https://instagram.faga1-1.fna.fbcdn.net/v/t51.2885-19/562795133_17944150848048092_3493629808361921483_n.jpg?stp=dst-jpg_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.faga1-1.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QFDMSduye_gD-B0mNHc_07Lua15d47C_8EaswOsaGR8eoiUN8SxnPC0BPiuXNPFDBQ&_nc_ohc=pX7SJwOl3A8Q7kNvwH6rTn9&_nc_gid=xOB7_4meG34AKcrOsQpTTA&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfpaWBJekQelgfzlW7lgaFU32ZZFSWkhsRIIpKwkBCWNFQ&oe=6975E294&_nc_sid=8b3546",
      
    },
    shows: false,
    secondsSinceMount: 0,
  };

  componentDidMount() {
    this.timerId = setInterval(() => {
      this.setState((prev) => ({
        secondsSinceMount: prev.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  toggleShow = () => {
    this.setState((prev) => ({ shows: !prev.shows }));
  };

  render() {
    const { Person, shows, secondsSinceMount } = this.state;

    return (
      <div style={{ minHeight: "100vh", padding: 24, fontFamily: "Arial" }}>
        <h1>Person Profile</h1>

        <p style={{ marginTop: 8 }}>
          Time since component mounted: <strong>{secondsSinceMount}</strong>{" "}
          second(s)
        </p>

        <button
          onClick={this.toggleShow}
          style={{
            marginTop: 12,
            padding: "10px 14px",
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div
            style={{
              marginTop: 20,
              maxWidth: 520,
              borderRadius: 16,
              padding: 16,
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            }}
          >
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              style={{
                width: "100%",
                height: 220,
                objectFit: "cover",
                borderRadius: 12,
              }}
            />

            <h2 style={{ marginTop: 12 }}>{Person.fullName}</h2>

            <p style={{ margin: "8px 0" }}>
              <strong>Profession:</strong> {Person.profession}
            </p>

            <p style={{ margin: 0 }}>
              <strong>Bio:</strong> {Person.bio}
            </p>
          </div>
        )}
      </div>
    );
  }
}
