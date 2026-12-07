import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'util';

// react-router 7 expects these web globals, which jsdom under Jest 27 lacks.
Object.assign(global, { TextEncoder, TextDecoder });
