
function UserGreeting(props) {

    const welcomeMessage = <h1 className="welcome-message">Welcome back, {props.username}!</h1>;

    const loginPrompt = <h1 className="login-prompt">Please sign up.</h1>;

    return(props.isLoggedIn ? welcomeMessage : loginPrompt);

}

// Confirmed prop-types are also deprecated for newer versions of React. The error occurs because modern React tooling like Vite doesn't include prop-types by default, unlike older tools like Create React App. While prop-types was once the standard for runtime type checking in React, the ecosystem has largely shifted to TypeScript for compile-time type safety. PropTypes add runtime overhead and bundle size, whereas TypeScript catches errors during development and gets compiled away. This shift, combined with Vite's minimal configuration approach, means prop-types must be manually installed and configured, explaining why tutorials from the PropTypes era (pre-2022) often encounter compatibility issues with modern setups.

// Sources:

// React Official Docs on TypeScript: reactjs.org/docs/static-type-checking.html#typescript - Shows React's official TypeScript recommendation

// Prop-types Package: npmjs.com/package/prop-types - Acknowledges it's "runtime type checking for React props and similar objects"

// Vite vs Create React App: vitejs.dev/guide/comparisons.html - Explains Vite's leaner approach compared to CRA's batteries-included philosophy

// React RFC on defaultProps Deprecation: github.com/reactjs/rfcs/pull/107 - Documents the move away from defaultProps in function components

export default UserGreeting;
