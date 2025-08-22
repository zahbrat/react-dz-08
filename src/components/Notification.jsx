import { Component } from "react";

export default class Notification extends Component {
  render = () => (
    <p className="text-lg text-gray-500 italic text-center font-medium p-4">
      {this.props.message}
    </p>
  );
}
