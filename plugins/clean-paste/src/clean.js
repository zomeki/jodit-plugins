import Jodit from './jodit.js';

export const defaultKeepStyles = [
  'background',
  'background-color',
  'border',
  /^border-.*/,
  'color',
  'float',
  'list-style-type',
  'margin',
  'margin-bottom',
  'margin-left',
  'margin-right',
  'margin-top',
  'padding',
  'text-align',
  'text-justify',
  'text-decoration',
  'text-indent',
  'vertical-align'
];

export default function(html, keepAttributes = Jodit.constants.PASTE_KEEP_ATTRIBUTES, keepStyles = defaultKeepStyles) {
  const div = Jodit.constants.globalDocument.createElement('div');
  div.innerHTML = Jodit.modules.Helpers.cleanFromWord(html, [...keepAttributes, 'style']);

  div.querySelectorAll('[style]').forEach(node => {
    const styles = [];

    Array.from(node.style).filter(property => shouldKeepStyle(property, keepStyles)).forEach(property => {
      const value = node.style.getPropertyValue(property);
      const priority = node.style.getPropertyPriority(property);
      if (value) {
        styles.push(`${property}: ${value}${priority ? ' !important' : ''}`);
      }
    });

    if (styles.length) {
      node.setAttribute('style', `${styles.join('; ')};`);
    } else {
      node.removeAttribute('style');
    }
  });

  return div.innerHTML;
}

function shouldKeepStyle(property, keepStyles) {
  return Array.isArray(keepStyles) && keepStyles.some(pattern => {
    if (typeof pattern === 'string') {
      return pattern === property;
    } else if (pattern instanceof RegExp) {
      return pattern.test(property);
    }
    return false;
  });
}
