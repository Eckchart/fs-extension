import React from "react";

// todo use react-error-boundary i guess
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong :(</h1>

          <p>Please make a bug report to mluukkai in Discord</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
