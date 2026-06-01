import React, { Component } from "react";

// Step 1: Define an interface for the component props.
// Since this specific component doesn't take props from outside, we leave it empty.
interface CounterProps {}

// Step 2: Define an interface describing the exact structure of the internal state.
interface CounterState {
  count: number;
}

// Step 3: Pass both interfaces into the Component generic class parameters: Component<Props, State>.
// This links TypeScript directly to "this.state" and "this.setState".
class Counter extends Component<CounterProps, CounterState> {
  // Explicitly assign the initial state satisfying our CounterState design
  state: CounterState = {
    count: 0,
  };

  // Arrow functions automatically bind 'this' contexts contextually.
  // TypeScript safely ensures that 'count' is calculated using a true number.
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    // FIXED: Moved the opening parenthesis to the same line as the 'return' keyword.
    // In JavaScript/TypeScript, putting an unparenthesized newline directly after return yields 'undefined'.
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
