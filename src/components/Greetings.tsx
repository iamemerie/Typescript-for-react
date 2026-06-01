import React from "react";

// Step 1: Define an explicit type contract (interface) for the props.
// This ensures that anyone rendering <Greeting /> must pass a string for the 'name' prop.
interface GreetingProps {
  name: string;
}

// Step 2: Use the React.FC (Functional Component) generic type wrapper.
// We pass our GreetingProps interface into it so destructuring ({ name }) is safely type-checked.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Export the component as the default module layout
export default Greeting;
