import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ScrollView style={{ flex: 1, padding: 40, backgroundColor: 'red', marginTop: 50 }}>
          <Text style={{ color: 'white', fontSize: 22, fontWeight: 'bold' }}>FATAL ERROR:</Text>
          <Text style={{ color: 'white', marginTop: 10, fontSize: 16 }}>{this.state.error?.toString()}</Text>
          <Text style={{ color: 'white', marginTop: 10, fontSize: 12 }}>{this.state.error?.stack}</Text>
        </ScrollView>
      );
    }
    return this.props.children;
  }
}
