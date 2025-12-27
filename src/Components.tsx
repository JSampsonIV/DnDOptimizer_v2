// Example of a functional component
import React, { useState } from 'react';

/*
// Utility function example
function calculateSum(a: number, b: number): number {
  return a + b;
}

// Functional component with props
interface GreetingProps {
  name: string;
}

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <h2>Hello, {name}!</h2>;
};

// Class component example (less common in modern React, but still valid)
class Counter extends React.Component<{}, { count: number }> {
  constructor(props: {}) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Another utility function
function formatDate(date: Date): string {
  return date.toLocaleDateString();
}
*/

function rollDie(sides: number): number {
    if (sides < 1) throw new Error('Die must have at least 1 side');
    return Math.floor(Math.random() * sides) + 1;
}
function rollDice(count: number = 1, sides: number): number[]{
    return Array.from({length: count }, () => rollDie(sides));
}
function rollDiceAndSum(count: number = 1, sides: number): number {
    return rollDice(count, sides).reduce((sum, roll) => sum + roll, 0);
}
//add separate die functions maybe?
/*function rollD4(): number { return rollDie(4); }
function rollD6(): number { return rollDie(6); }
function rollD8(): number { return rollDie(8); }
function rollD10(): number { return rollDie(10); }
function rollD12(): number { return rollDie(12); }
function rollD20(): number { return rollDie(20); }
function rollD100(): number { return rollDie(100); }*/

// Main component demonstrating usage
const Components: React.FC = () => {
  
    /*const [name, setName] = useState<string>('World');

  const sum = calculateSum(5, 10);
  const today = formatDate(new Date());

  return (
    <div>
      <Greeting name={name} />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <p>Sum of 5 + 10 = {sum}</p>
      <p>Today's date: {today}</p>
      <Counter />
    </div>
  );*/
};

export default Components;