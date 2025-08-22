import { Component } from "react";

export default class Statictics extends Component {
  render = () => {
    const { good, neutral, bad, total, positivePercentage } = this.props;

    return (
      <>
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 text-center">
          Statistics
        </h2>
        <div className="space-y-2">
          <p className="flex justify-between items-center text-lg text-gray-600">
            Good: <span className="font-bold text-green-500">{good}</span>
          </p>
          <p className="flex justify-between items-center text-lg text-gray-600">
            Neutral:{" "}
            <span className="font-bold text-yellow-500">{neutral}</span>
          </p>
          <p className="flex justify-between items-center text-lg text-gray-600">
            Bad: <span className="font-bold text-red-500">{bad}</span>
          </p>
          <p className="flex justify-between items-center text-lg font-medium pt-2 border-t-2 border-gray-200 mt-2">
            Total: <span className="font-bold text-gray-800">{total}</span>
          </p>
          <p className="flex justify-between items-center text-lg text-gray-600">
            Positive feedback:{" "}
            <span className="font-bold text-blue-600">
              {positivePercentage}%
            </span>
          </p>
        </div>
      </>
    );
  };
}
