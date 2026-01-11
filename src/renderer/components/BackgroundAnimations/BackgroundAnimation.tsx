import React from 'react';
import Starfield from './Starfield';
import Grid from './Grid';

interface BackgroundAnimationProps {
  type: 'starfield' | 'grid' | 'none';
}

export default function BackgroundAnimation({ type }: BackgroundAnimationProps) {
  if (type === 'none') {
    return null;
  }

  if (type === 'starfield') {
    return <Starfield />;
  }

  if (type === 'grid') {
    return <Grid />;
  }

  return null;
}
