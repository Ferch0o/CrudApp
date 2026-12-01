import React, { Component } from "react";
import UserService from "../services/user-service";

export default class Home extends Component {
  state = {
    content: [],
    error: ""
  };

  componentDidMount() {
    UserService.getPublicContent().then(
      response => {
        this.setState({
          content: response.data.heros || []
        });
      },
      error => {
        this.setState({
          error: error.message,
          content: []
        });
      }
    );
  }

  render() {
    return (
      <div className="container">
        <h2>Registros del sistema</h2>

        {this.state.error && (
          <p className="alert alert-danger">
            {this.state.error}
          </p>
        )}

        {this.state.content.length === 0 && !this.state.error && (
          <p>No hay registros todavía.</p>
        )}

        {this.state.content.map((item, index) => (
          <div className="card mb-3" key={item._id || index}>
            <div className="card-body">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
