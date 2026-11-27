import Jodit from './jodit.js';
import Plugin from './plugin.js';
import { defaultKeepStyles } from './clean';

Jodit.plugins.add('paste-patch', Plugin);
Jodit.defaultOptions.cleanPasteKeepStyles = defaultKeepStyles;

export default Plugin;
