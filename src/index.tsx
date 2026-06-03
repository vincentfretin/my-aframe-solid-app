/* @refresh reload */
import 'aframe';
import '@sparkjsdev/spark';
import { render } from 'solid-js/web';
import './index.css';
import App from './App.tsx';

const root = document.getElementById('root');

render(() => <App />, root!);
