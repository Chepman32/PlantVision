import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary Component
 * Catches React errors and displays fallback UI
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to error reporting service
    console.error('Error Boundary caught error:', error, errorInfo);

    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <View style={styles.container}>
          <ScrollView contentContainerStyle={styles.content}>
            <Text variant="displayLarge" style={styles.emoji}>
              🌿💔
            </Text>
            <Text variant="displayMedium" style={styles.title}>
              Oops! Something went wrong
            </Text>
            <Text variant="bodyMedium" color={colors.text.secondary.light} style={styles.message}>
              We encountered an unexpected error. Don't worry, your data is safe.
            </Text>

            {__DEV__ && this.state.error && (
              <View style={styles.errorDetails}>
                <Text variant="labelSmall" style={styles.errorTitle}>
                  Error Details (Development only):
                </Text>
                <Text variant="captionSmall" style={styles.errorText}>
                  {this.state.error.toString()}
                </Text>
                {this.state.error.stack && (
                  <Text variant="captionSmall" style={styles.stackTrace}>
                    {this.state.error.stack}
                  </Text>
                )}
              </View>
            )}

            <Button
              title="Try Again"
              onPress={this.resetError}
              variant="primary"
              style={styles.button}
            />
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing[8],
  },
  emoji: {
    fontSize: 64,
    marginBottom: spacing[6],
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[4],
  },
  message: {
    textAlign: 'center',
    marginBottom: spacing[8],
  },
  errorDetails: {
    width: '100%',
    backgroundColor: colors.surface.lightElevated,
    padding: spacing[4],
    borderRadius: 8,
    marginBottom: spacing[6],
  },
  errorTitle: {
    marginBottom: spacing[2],
    color: colors.error,
  },
  errorText: {
    color: colors.text.secondary.light,
    marginBottom: spacing[2],
  },
  stackTrace: {
    color: colors.text.disabled.light,
    fontFamily: 'monospace',
  },
  button: {
    minWidth: 200,
  },
});
