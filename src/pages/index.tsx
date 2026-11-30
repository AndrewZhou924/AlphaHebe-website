import React from 'react';
import Celestial from '../components/Celestial';
import {hebe} from '../data/hebe';

export default function HebePreview() {
  return <Celestial content={hebe} layout="identity"/>;
}
