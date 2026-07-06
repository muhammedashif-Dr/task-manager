import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
  const getDimensions = () => {
    switch (size) {
      case 'small':
        return { width: '20px', height: '20px', borderWidth: '2px' };
      case 'large':
        return { width: '48px', height: '48px', borderWidth: '4px' };
      case 'medium':
      default:
        return { width: '32px', height: '32px', borderWidth: '3px' };
    }
  };

  const { width, height, borderWidth } = getDimensions();

  return (
    <div
      style={{
        width,
        height,
        borderWidth,
        borderStyle: 'solid',
        borderColor: 'rgba(99, 102, 241, 0.1)',
        borderTopColor: '#6366f1',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }}
    />
  );
};

export default LoadingSpinner;
