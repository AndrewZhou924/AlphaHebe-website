import React from 'react';
import Head from '@docusaurus/Head';
import Celestial from '../components/Celestial';
import {hebe} from '../data/hebe';

export default function PComparison() {
  return <><Head><meta name="robots" content="noindex, nofollow"/></Head><Celestial content={hebe} layout="paired"/></>;
}
