import { useEffect, useState } from 'react';
import api, { apiErrorMessage } from '../../shared/services/api';

export async function readAdmin(path, signal) {
  const rows = [];
  for (let page = 1; ; page++) {
    const { data } = await api.get('/admin/' + path, { signal, params: { page, limit: 100 } });
    if (!data.pagination) return data.data;
    rows.push(...data.data);
    if (page >= data.pagination.pages) return rows;
  }
}

export function useAdminData(path) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({});
  const key = path + ':' + version;
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    readAdmin(path, controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ key, data });
    }).catch(err => {
      if (!controller.signal.aborted) setResult({ key, error: apiErrorMessage(err, 'Unable to load records.') });
    });
    return () => controller.abort();
  }, [path, key]);
  return { ...(result.key === key ? result : {}), reload: () => setVersion(v => v + 1) };
}

export function downloadCsv(name, rows) {
  const quote = value => {
    let text = String(value ?? '');
    if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const csv = rows.map(row => row.map(quote).join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  link.download = name + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function useUnsavedChanges() {
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (!dirty) return;
    function warn(event) {
      event.preventDefault();
      event.returnValue = true;
    }
    function checkLink(event) {
      const link = event.target.closest('a[href]');
      if (!link || link.target || link.download || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!window.confirm('Discard your unsaved changes?')) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', checkLink, true);
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.removeEventListener('click', checkLink, true);
    };
  }, [dirty]);
  return { markDirty: () => setDirty(true), markSaved: () => setDirty(false) };
}
