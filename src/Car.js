import React from "react";

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = { Number: "8" };
  }

  render() {
    return (
      <div>
        <h2>
          Car Component {this.state.Number} {this.props.brand}
        </h2>
        <button onClick={() => this.setState({ Number: "10" })}>
          改變數字
        </button>
      </div>
    );
  }
}

export default Car;
