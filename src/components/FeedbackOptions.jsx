import { Component } from "react";

export default class FeedbackOptions extends Component {
  render = () => (
    <div className="flex gap-4 justify-center">
      {this.props.options.map((option) => (
        <button
          key={option}
          onClick={() => this.props.onLeaveFeedback(option)}
          className={`py-2 px-6 text-white rounded-full font-bold shadow-md transition-transform hover:scale-105 cursor-pointer ${
            option === "good"
              ? "bg-green-500"
              : option === "neutral"
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        >
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </button>
      ))}
    </div>
  );
}
