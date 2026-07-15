import { Bold, Heading1, Heading2, List, ListOrdered, Table2, Link2, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

// Inserta una etiqueta de apertura/cierre alrededor del texto seleccionado en el textarea.
function wrapSelection(textareaRef, openTag, closeTag = '') {
  const textarea = textareaRef.current;
  if (!textarea) return;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const selected = text.substring(start, end);
  const replacement = openTag + selected + closeTag;
  const newValue = text.substring(0, start) + replacement + text.substring(end);

  textarea.value = newValue;
  textarea.focus();
  if (selected.length === 0) textarea.selectionEnd = start + openTag.length;
  else textarea.selectionEnd = start + replacement.length;

  return newValue;
}

export default function RichTextToolbar({ textareaRef, onChange }) {
  const apply = (open, close = '') => {
    const newValue = wrapSelection(textareaRef, open, close);
    if (newValue !== undefined) onChange(newValue);
  };

  const insertList = (type) => apply(`<${type}>\n  <li>`, `</li>\n</${type}>\n`);

  const insertTable = () =>
    apply(
      `<table style="width:100%; border-collapse: collapse;">\n  <tr>\n    <th style="border:1px solid #cbd5e1; padding:8px;">Columna 1</th>\n    <th style="border:1px solid #cbd5e1; padding:8px;">Columna 2</th>\n  </tr>\n  <tr>\n    <td style="border:1px solid #cbd5e1; padding:8px;">Dato A</td>\n    <td style="border:1px solid #cbd5e1; padding:8px;">Dato B</td>\n  </tr>\n</table>\n`
    );

  const insertLink = () => {
    const url = window.prompt('Ingresa la URL del enlace:');
    if (url) apply(`<a href="${url}" target="_blank" rel="noreferrer">`, '</a>');
  };

  const buttons = [
    { icon: Heading1, title: 'Título 1', action: () => apply('<h1>', '</h1>') },
    { icon: Heading2, title: 'Título 2', action: () => apply('<h2>', '</h2>') },
    { icon: Bold, title: 'Negrita', action: () => apply('<b>', '</b>') },
    { icon: List, title: 'Lista con viñetas', action: () => insertList('ul') },
    { icon: ListOrdered, title: 'Lista numerada', action: () => insertList('ol') },
    { icon: Table2, title: 'Tabla', action: insertTable },
    { icon: Link2, title: 'Enlace', action: insertLink },
    { icon: AlignLeft, title: 'Alinear izquierda', action: () => apply("<div style='text-align:left;'>", '</div>') },
    { icon: AlignCenter, title: 'Centrar', action: () => apply("<div style='text-align:center;'>", '</div>') },
    { icon: AlignRight, title: 'Alinear derecha', action: () => apply("<div style='text-align:right;'>", '</div>') },
  ];

  return (
    <div className="flex flex-wrap gap-1.5 bg-gray-100 dark:bg-gray-900 p-2 rounded-t-xl border border-gray-200 dark:border-gray-700 border-b-0">
      {buttons.map(({ icon: Icon, title, action }) => (
        <button
          key={title}
          type="button"
          title={title}
          onClick={action}
          className="w-8 h-8 flex items-center justify-center rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}
